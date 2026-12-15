// Tiny wrapper around the /api routes. The login cookie is HttpOnly, so JS never sees it.
async function call(path, { method = "GET", body } = {}) {
  const r = await fetch(path, {
    method,
    credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data.error || `Request failed (${r.status})`);
    err.status = r.status;
    throw err;
  }
  return data;
}

export const api = {
  me: () => call("/api/auth"),
  loginAdmin: (password) => call("/api/auth", { method: "POST", body: { action: "login", role: "admin", password } }),
  loginStudent: (code) => call("/api/auth", { method: "POST", body: { action: "login", role: "student", code } }),
  logout: () => call("/api/auth", { method: "POST", body: { action: "logout" } }),
  videos: () => call("/api/videos"),
  play: (id) => call("/api/videos", { method: "POST", body: { action: "play", id } }),
  admin: (action, data = {}) => call("/api/videos", { method: "POST", body: { action, ...data } })
};
