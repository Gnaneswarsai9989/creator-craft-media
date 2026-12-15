// Workshop videos, hosted on VdoCipher (DRM: screen recordings come out black on supported devices).
//
// GET  /api/videos                          → list (students: visible + ready only; admin: all)
// POST /api/videos {action:"play",   id}             student/admin: one-time DRM playback key
// POST /api/videos {action:"upload", ...meta}        admin: creates the video, returns upload form for the browser
// POST /api/videos {action:"import", url, ...meta}   admin: VdoCipher copies a video from a link
// POST /api/videos {action:"update", id, ...meta}    admin: change title/module/order/visibility
// POST /api/videos {action:"delete", id}             admin: delete from VdoCipher
import { send, getSession, vdo, pickMeta, metaToDescription, readMeta, TAG, missingEnv } from "./_lib.js";

// Short cache so many students opening the page at once don't hit the VdoCipher API every time.
let cache = { at: 0, items: null };
const CACHE_MS = 30 * 1000;
const bust = () => (cache = { at: 0, items: null });

const realPoster = (v) => {
  const p = v.posters?.[v.posters.length - 1]?.posterUrl || v.poster || "";
  return /placehold/.test(p) ? "" : p;
};

async function listAll(fresh = false) {
  if (!fresh && cache.items && Date.now() - cache.at < CACHE_MS) return cache.items;
  let rows = [], page = 1;
  const limit = 40;
  for (;;) {
    const q = new URLSearchParams({ tags: TAG(), page: String(page), limit: String(limit) });
    const data = await vdo(`/videos?${q}`);
    rows = rows.concat(data.rows || []);
    if (!data.rows || data.rows.length < limit || rows.length >= (data.count || 0)) break;
    page++;
  }
  const items = rows.map((v) => ({
    id: v.id,
    title: v.title,
    ...readMeta(v),
    status: v.status, // PRE-Upload → Queued → Processing → ready
    ready: v.status === "ready",
    length: Number(v.length) || 0,
    thumb: realPoster(v),
    createdAt: v.upload_time
  })).sort((a, b) =>
    a.module.localeCompare(b.module, undefined, { numeric: true }) || a.order - b.order || a.title.localeCompare(b.title));
  cache = { at: Date.now(), items };
  return items;
}

async function tagAndDescribe(id, meta) {
  await vdo(`/videos/${id}`, { method: "POST", body: { title: meta.title, description: metaToDescription(meta) } });
  await vdo("/videos/tags", { method: "POST", body: { videos: [id], tags: [TAG()] } });
}

// Moving watermark drawn by VdoCipher inside the protected video (also in fullscreen).
function watermark() {
  const stamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric" });
  return JSON.stringify([
    { type: "rtext", text: `Creative Craft Media · Students only · ${stamp}`, alpha: "0.55", color: "0xFFFFFF", size: "14", interval: "5000" }
  ]);
}

export default async function handler(req, res) {
  const missing = missingEnv();
  if (missing.length) return send(res, 500, { error: `Server not set up. Missing env: ${missing.join(", ")}` });

  const s = getSession(req);
  if (!s) return send(res, 401, { error: "Please log in" });
  const isAdmin = s.role === "admin";

  try {
    if (req.method === "GET") {
      const all = await listAll(isAdmin);
      if (isAdmin) return send(res, 200, { videos: all });
      const visible = all.filter((v) => v.published && v.ready)
        .map(({ id, title, module, order, description, thumb, length }) => ({ id, title, module, order, description, thumb, length }));
      return send(res, 200, { videos: visible });
    }
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });

    const b = req.body || {};

    if (b.action === "play") {
      const v = (await listAll(isAdmin)).find((x) => x.id === b.id);
      if (!v || (!isAdmin && !v.published)) return send(res, 404, { error: "Video not found" });
      if (!v.ready) return send(res, 409, { error: "This video is still processing. Try again in a few minutes." });
      // OTP is valid for 5 minutes to START playback; once playing it keeps going.
      const otp = await vdo(`/videos/${v.id}/otp`, { method: "POST", body: { ttl: 300, annotate: watermark() } });
      return send(res, 200, { otp: otp.otp, playbackInfo: otp.playbackInfo });
    }

    if (!isAdmin) return send(res, 403, { error: "Admins only" });
    const meta = pickMeta(b);

    if (b.action === "upload") {
      // Creates the video and returns a short-lived S3 form; the browser sends the file straight there.
      const data = await vdo(`/videos?${new URLSearchParams({ title: meta.title })}`, { method: "PUT" });
      await tagAndDescribe(data.videoId, meta);
      bust();
      return send(res, 200, { videoId: data.videoId, upload: data.clientPayload });
    }

    if (b.action === "import") {
      const url = String(b.url || "").trim();
      if (!/^https:\/\/\S+$/i.test(url)) return send(res, 400, { error: "Paste a full https:// video link" });
      const v = await vdo("/videos/importUrl", { method: "PUT", body: { url, title: meta.title } });
      await tagAndDescribe(v.id, meta);
      bust();
      return send(res, 200, { ok: true, id: v.id });
    }

    if (b.action === "update") {
      if (!b.id) return send(res, 400, { error: "Missing video id" });
      await vdo(`/videos/${encodeURIComponent(b.id)}`, { method: "POST", body: { title: meta.title, description: metaToDescription(meta) } });
      bust();
      return send(res, 200, { ok: true });
    }

    if (b.action === "delete") {
      if (!b.id) return send(res, 400, { error: "Missing video id" });
      await vdo(`/videos?${new URLSearchParams({ videos: b.id })}`, { method: "DELETE" });
      bust();
      return send(res, 200, { ok: true });
    }

    return send(res, 400, { error: "Unknown action" });
  } catch (err) {
    console.error(err);
    return send(res, 502, { error: err.message || "VdoCipher request failed" });
  }
}
