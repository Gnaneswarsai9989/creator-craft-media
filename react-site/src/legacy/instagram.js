// Same Instagram embed script the original pages loaded (async).
export function initInstagram() {
  if (window.instgrm) { window.instgrm.Embeds.process(); return; }
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.instagram.com/embed.js";
  document.body.appendChild(s);
}
