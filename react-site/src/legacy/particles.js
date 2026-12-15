// Original particles setup from index.html. Same CDN script, same config.
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.body.appendChild(s);
  });
}

export function initParticles() {
  return loadScript("https://cdn.jsdelivr.net/npm/tsparticles@2/tsparticles.bundle.min.js").then(() => {
    const tsParticles = window.tsParticles;
    tsParticles.load("tsparticles", {
      background: {
        color: { value: "transparent" }
      },
      fpsLimit: 60,
      particles: {
        color: { value: "#38bdf8" }, // cyan logo color
        links: {
          color: "#38bdf8",
          distance: 150,
          enable: false,
          opacity: 0.3,
          width: 1
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: false,
          straight: false,
          outModes: { default: "out" }
        },
        number: {
          density: { enable: true, area: 800 },
          value: 60
        },
        opacity: {
          value: 0.6
        },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 2.5 } }
      },
      detectRetina: true
    });
  }).catch((e) => console.error(e));
}
