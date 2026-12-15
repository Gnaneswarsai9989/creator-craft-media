// Shared server helpers. Files starting with "_" are not exposed as API routes by Vercel.
import crypto from "node:crypto";

const env = (k) => process.env[k] || "";
export const TAG = () => env("GUMLET_TAG") || "workshop";

/* ── Small utils ── */
const sha256 = (s) => crypto.createHash("sha256").update(String(s)).digest();
export function safeEqual(a, b) {
  // Hash first so lengths always match → constant-time compare.
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}
const fingerprint = (s) => sha256(s).toString("hex").slice(0, 12);
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function send(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(data);
}

const AUTH_KEYS = ["ADMIN_PASSWORD", "STUDENT_CODE", "SESSION_SECRET"];
const VIDEO_KEYS = ["GUMLET_API_KEY", "GUMLET_WORKSPACE_ID", "GUMLET_ORG_ID", "GUMLET_SIGN_SECRET"];
// Login only needs the auth keys; video routes also need Gumlet.
export function missingEnv(withVideo = true) {
  return (withVideo ? [...AUTH_KEYS, ...VIDEO_KEYS] : AUTH_KEYS).filter((k) => !env(k));
}

/* ── Sessions: signed cookie, no database ──
   The token carries a fingerprint of the current password/code, so changing
   ADMIN_PASSWORD or STUDENT_CODE in Vercel logs everyone out instantly. */
const COOKIE = "ccm_session";

function credFingerprint(role) {
  return fingerprint(role === "admin" ? env("ADMIN_PASSWORD") : env("STUDENT_CODE"));
}

export function createSession(res, role, name) {
  const maxAge = role === "admin" ? 12 * 3600 : 30 * 24 * 3600;
  const payload = { role, name, fp: credFingerprint(role), exp: Date.now() + maxAge * 1000 };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", env("SESSION_SECRET")).update(body).digest("base64url");
  res.setHeader("Set-Cookie", `${COOKIE}=${body}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`);
  return { role, name };
}

export function clearSession(res) {
  res.setHeader("Set-Cookie", `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`);
}

export function getSession(req) {
  const raw = (req.headers.cookie || "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
  if (!raw || !env("SESSION_SECRET")) return null;
  const [body, sig] = raw.slice(COOKIE.length + 1).split(".");
  if (!body || !sig) return null;
  const good = crypto.createHmac("sha256", env("SESSION_SECRET")).update(body).digest("base64url");
  if (!safeEqual(sig, good)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (p.exp < Date.now() || p.fp !== credFingerprint(p.role)) return null;
    return { role: p.role, name: p.name };
  } catch { return null; }
}

/* ── Gumlet (DRM video host: Widevine + FairPlay) ── */
const GUMLET = "https://api.gumlet.com/v1";
export const WORKSPACE = () => env("GUMLET_WORKSPACE_ID");

export async function gumlet(path, { method = "GET", body } = {}) {
  const r = await fetch(GUMLET + path, {
    method,
    headers: {
      Authorization: "Bearer " + env("GUMLET_API_KEY"),
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await r.text();
  let data = {};
  try { data = JSON.parse(text); } catch { data = { message: text }; }
  if (!r.ok) throw new Error(data.error?.message || data.message || `Gumlet error ${r.status}`);
  return data;
}

// One-time DRM playback token. Signed on the server; the secret never reaches the browser.
// Gumlet scheme: HMAC-SHA1( base64-decoded secret, "/{orgId}/{assetId}?expires={ms}" ) as hex.
export function drmToken(assetId, lifetimeSeconds = 300) {
  const expires = Date.now() + lifetimeSeconds * 1000;
  const toSign = `/${env("GUMLET_ORG_ID")}/${assetId}?${new URLSearchParams({ expires })}`;
  const token = crypto.createHmac("sha1", Buffer.from(env("GUMLET_SIGN_SECRET"), "base64")).update(toSign).digest("hex");
  return { token, expires };
}

/* ── Lesson details are stored in the Gumlet video's own metadata, so no database is needed. ── */
export function pickMeta(b = {}) {
  return {
    title: String(b.title || "").trim().slice(0, 150) || "Untitled",
    module: String(b.module || "").trim().slice(0, 80),
    order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
    description: String(b.description || "").trim().slice(0, 1500),
    published: !!b.published
  };
}
export const metaToGumlet = (m) => ({
  module: m.module, order: String(m.order), published: m.published ? "true" : "false", description: m.description
});
export function readMeta(md = {}) {
  return { module: md.module || "", order: Number(md.order) || 0, published: md.published === "true", description: md.description || "" };
}
