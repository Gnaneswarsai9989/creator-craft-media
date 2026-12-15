// After `vite build`, render the public pages to HTML so search engines and link previews
// see the full content without running JavaScript (same as the original static site).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const server = await import(pathToFileURL(path.resolve("dist-server/entry-server.js")).href);
const pages = [["index.html", "Home"], ["services.html", "Services"], ["testimonials.html", "Testimonials"]];

for (const [file, name] of pages) {
  const p = path.resolve("dist", file);
  const html = fs.readFileSync(p, "utf8");
  if (!html.includes('<div id="root"></div>')) throw new Error(`No root div in ${file}`);
  fs.writeFileSync(p, html.replace('<div id="root"></div>', `<div id="root">${server.render(name)}</div>`));
  console.log(`prerendered ${file}`);
}
fs.rmSync("dist-server", { recursive: true, force: true });
