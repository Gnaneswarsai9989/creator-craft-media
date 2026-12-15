import React, { useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

// The original page scripts were plain DOM scripts. They run once, after React has
// rendered the markup, exactly like they ran after the HTML loaded before.
// Errors are caught so a script problem can never blank the page.
function runAll(effects) {
  for (const fn of effects) {
    try { fn(); } catch (err) { setTimeout(() => { throw err; }); }
  }
}

export function mountPage(Page, effects = []) {
  let ran = false;
  function App() {
    useEffect(() => { if (!ran) { ran = true; runAll(effects); } }, []);
    return <Page />;
  }
  const root = document.getElementById("root");
  // Pages are pre-rendered to HTML at build time (for SEO); React then takes over that HTML.
  if (root.firstElementChild) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}
