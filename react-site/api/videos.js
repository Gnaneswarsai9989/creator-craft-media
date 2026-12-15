// Workshop videos, hosted on Gumlet with DRM (Widevine + FairPlay).
//
// GET  /api/videos                          → list (students: visible + ready only; admin: all)
// POST /api/videos {action:"play",   id}             student/admin: signed DRM player link (expires in 5 min)
// POST /api/videos {action:"upload", ...meta}        admin: creates the video, returns a direct upload URL for the browser
// POST /api/videos {action:"import", url, ...meta}   admin: Gumlet copies a video from a link
// POST /api/videos {action:"update", id, ...meta}    admin: change title/module/order/visibility
// POST /api/videos {action:"delete", id}             admin: delete from Gumlet
import { send, getSession, gumlet, drmToken, pickMeta, metaToGumlet, readMeta, TAG, WORKSPACE, missingEnv } from "./_lib.js";

// Short cache so many students opening the page at once don't hit the Gumlet API every time.
let cache = { at: 0, items: null };
const CACHE_MS = 30 * 1000;
const bust = () => (cache = { at: 0, items: null });

async function listAll(fresh = false) {
  if (!fresh && cache.items && Date.now() - cache.at < CACHE_MS) return cache.items;
  const byId = new Map();
  let pageToken = "";
  for (let i = 0; i < 20; i++) {
    const q = new URLSearchParams({ tag: TAG(), ...(pageToken ? { page_token: pageToken } : {}) });
    const data = await gumlet(`/video/assets/list/${WORKSPACE()}?${q}`);
    const before = byId.size;
    for (const a of data.all_assets || []) byId.set(a.asset_id, a);
    // Stop when there's no next page, or a page brought nothing new.
    if (!data.next_page_token || data.next_page_token === pageToken || byId.size === before) break;
    pageToken = data.next_page_token;
  }
  const rows = [...byId.values()];
  const items = rows.map((a) => ({
    id: a.asset_id,
    title: a.input?.title || "Untitled",
    ...readMeta(a.input?.metadata),
    status: a.status, // upload-pending → ready-to-schedule → queued/processing → ready
    ready: a.status === "ready",
    length: Math.round(Number(a.input?.duration) || 0),
    thumb: a.status === "ready" ? (a.output?.thumbnail_url?.[0] || "") : "",
    createdAt: a.created_at
  })).sort((a, b) =>
    a.module.localeCompare(b.module, undefined, { numeric: true }) || a.order - b.order || a.title.localeCompare(b.title));
  cache = { at: Date.now(), items };
  return items;
}

function newAssetBody(meta) {
  return {
    collection_id: WORKSPACE(),
    format: "ABR",
    enable_drm: true, // Widevine + FairPlay
    title: meta.title,
    tag: [TAG()],
    metadata: metaToGumlet(meta)
  };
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
      // Token is valid for 5 minutes to START playback.
      const { token, expires } = drmToken(v.id, 300);
      const q = new URLSearchParams({ token, expires: String(expires), disabled_player_control: "pip", playsinline: "true" });
      return send(res, 200, { src: `https://play.gumlet.io/embed/${v.id}?${q}` });
    }

    if (!isAdmin) return send(res, 403, { error: "Admins only" });
    const meta = pickMeta(b);

    if (b.action === "upload") {
      // Creates the video; the browser then PUTs the file straight to Gumlet's storage.
      const a = await gumlet("/video/assets/upload", { method: "POST", body: newAssetBody(meta) });
      bust();
      return send(res, 200, { id: a.asset_id, uploadUrl: a.upload_url });
    }

    if (b.action === "import") {
      const url = String(b.url || "").trim();
      if (!/^https:\/\/\S+$/i.test(url)) return send(res, 400, { error: "Paste a full https:// video link" });
      const a = await gumlet("/video/assets", { method: "POST", body: { ...newAssetBody(meta), input: url } });
      bust();
      return send(res, 200, { ok: true, id: a.asset_id });
    }

    if (b.action === "update") {
      if (!b.id) return send(res, 400, { error: "Missing video id" });
      await gumlet("/video/assets/update", { method: "POST", body: { asset_id: b.id, title: meta.title, metadata: metaToGumlet(meta) } });
      bust();
      return send(res, 200, { ok: true });
    }

    if (b.action === "delete") {
      if (!b.id) return send(res, 400, { error: "Missing video id" });
      await gumlet(`/video/assets/${encodeURIComponent(b.id)}`, { method: "DELETE" });
      bust();
      return send(res, 200, { ok: true });
    }

    return send(res, 400, { error: "Unknown action" });
  } catch (err) {
    console.error(err);
    return send(res, 502, { error: err.message || "Gumlet request failed" });
  }
}
