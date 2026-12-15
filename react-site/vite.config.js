import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Local development only: runs the /api functions and the /workshop + /admin URLs inside
// the Vite dev server, so `npm run dev` works without the Vercel CLI. (Vercel does this in production.)
function localServer() {
  return {
    name: "local-api",
    configureServer(server) {
      const env = loadEnv("development", process.cwd(), "");
      for (const [k, v] of Object.entries(env)) if (process.env[k] === undefined) process.env[k] = v;

      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split("?")[0].replace(/\/+$/, "");
        if (path === "/workshop" || path === "/admin") { req.url = `${path}.html`; return next(); }
        const m = path.match(/^\/api\/([a-z-]+)$/);
        if (!m) return next();
        try {
          const mod = await server.ssrLoadModule(`/api/${m[1]}.js`);
          let raw = "";
          for await (const chunk of req) raw += chunk;
          try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
          res.status = (code) => { res.statusCode = code; return res; };
          res.json = (data) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(data)); };
          await mod.default(req, res);
        } catch (err) {
          console.error(err);
          res.statusCode = 500; res.end(JSON.stringify({ error: err.message }));
        }
      });
    }
  };
}

// Multi-page build: every original page keeps its own URL (/, /services.html, /testimonials.html).
export default defineConfig({
  plugins: [react(), localServer()],
  build: {
    sourcemap: false,
    rollupOptions: {
      input: {
        index: "index.html",
        services: "services.html",
        testimonials: "testimonials.html",
        workshop: "workshop.html",
        admin: "admin.html"
      }
    }
  }
});
