// GET  /api/auth                      → who is logged in
// POST /api/auth {action:"login", role:"admin", password}
// POST /api/auth {action:"login", role:"student", code}
// POST /api/auth {action:"logout"}
import { send, getSession, createSession, clearSession, safeEqual, sleep, missingEnv } from "./_lib.js";

export default async function handler(req, res) {
  const missing = missingEnv(false);
  if (missing.length) return send(res, 500, { error: `Server not set up. Missing env: ${missing.join(", ")}` });

  if (req.method === "GET") {
    const s = getSession(req);
    return s ? send(res, 200, s) : send(res, 401, { error: "Not logged in" });
  }
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });

  const b = req.body || {};
  if (b.action === "logout") { clearSession(res); return send(res, 200, { ok: true }); }
  if (b.action !== "login") return send(res, 400, { error: "Unknown action" });

  if (b.role === "admin") {
    if (!safeEqual(b.password || "", process.env.ADMIN_PASSWORD)) {
      await sleep(800); // slow down password guessing
      return send(res, 401, { error: "Wrong password" });
    }
    return send(res, 200, createSession(res, "admin", "Admin"));
  }

  if (b.role === "student") {
    if (!safeEqual(String(b.code || "").trim(), process.env.STUDENT_CODE.trim())) {
      await sleep(800);
      return send(res, 401, { error: "Wrong access code" });
    }
    return send(res, 200, createSession(res, "student", "Student"));
  }

  return send(res, 400, { error: "Unknown role" });
}
