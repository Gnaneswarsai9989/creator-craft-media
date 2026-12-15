import React, { useEffect, useRef, useState } from "react";
import { api } from "./api.js";

// Gumlet's DRM player (Widevine + FairPlay) runs in an iframe from a signed link that expires in
// 5 minutes. On hardware-secure devices, screen recordings of it come out black.
// Videos only play on devices with hardware DRM (Widevine L1, set in Gumlet), because only those
// turn screen recordings black. Apple devices use FairPlay instead, so they are left to Gumlet.
const isApple = typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.userAgent || navigator.platform || "");
let hwCheck;
function hasHardwareDrm() {
  if (isApple) return Promise.resolve(true);
  if (!navigator.requestMediaKeySystemAccess) return Promise.resolve(false);
  return (hwCheck ||= navigator.requestMediaKeySystemAccess("com.widevine.alpha", [{
    initDataTypes: ["cenc"],
    videoCapabilities: [{ contentType: 'video/mp4; codecs="avc1.42E01E"', robustness: "HW_SECURE_ALL" }]
  }]).then(() => true, () => false));
}

export default function Player({ video }) {
  const frame = useRef(null);
  const [src, setSrc] = useState("");
  const [error, setError] = useState("");
  const [shield, setShield] = useState(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => { hasHardwareDrm().then(setSupported); }, []);

  /* ── Get a signed, one-time DRM player link for this video ── */
  useEffect(() => {
    if (!video) return;
    let cancelled = false;
    setSrc(""); setError("");
    api.play(video.id)
      .then((r) => !cancelled && setSrc(r.src))
      .catch((e) => !cancelled && setError(e.message));
    return () => { cancelled = true; };
  }, [video?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Page protection: cover + pause when leaving, block save/print/devtools/screenshot keys ── */
  useEffect(() => {
    // The player is cross-origin, so instead of pausing it we remove it while the cover is shown.
    const cover = (title, text) => setShield({ title, text });
    const onHide = () => document.hidden && cover("Video paused", "Playback pauses when you leave this page.");
    // Clicking inside the player moves focus into its iframe, which also "blurs" the page — ignore that.
    const onBlur = () => setTimeout(() => {
      if (document.activeElement !== frame.current) cover("Video paused", "Playback pauses when you leave this window.");
    }, 0);
    const block = (e) => { if (e.target.tagName !== "INPUT") e.preventDefault(); };
    const shot = () => {
      cover("Screenshots are not allowed", "This video is protected. Click continue to resume.");
      navigator.clipboard?.writeText("").catch(() => {});
    };
    const onKey = (e) => {
      const k = (e.key || "").toLowerCase(), mod = e.ctrlKey || e.metaKey;
      const isShot = k === "printscreen" || (mod && e.shiftKey && ["s", "3", "4", "5"].includes(k));
      const blocked = isShot || k === "f12" || (mod && ["s", "u", "p"].includes(k)) ||
        (mod && e.shiftKey && ["i", "j", "c"].includes(k)) || (e.metaKey && e.altKey && ["i", "j", "c"].includes(k));
      if (blocked) { e.preventDefault(); e.stopPropagation(); if (isShot) shot(); }
    };
    const onKeyUp = (e) => e.key === "PrintScreen" && shot();

    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("blur", onBlur);
    ["contextmenu", "dragstart", "copy", "cut"].forEach((ev) => document.addEventListener(ev, block));
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("keyup", onKeyUp);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("blur", onBlur);
      ["contextmenu", "dragstart", "copy", "cut"].forEach((ev) => document.removeEventListener(ev, block));
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  if (!video) return <div className="player"><div className="player-empty">Lessons will appear here once they're added.</div></div>;

  if (!supported) return (
    <div className="player"><div className="player-empty"><div style={{ maxWidth: 420, padding: 20, textAlign: "center", lineHeight: 1.6 }}>
      <b>This device can't play the workshop videos.</b><br />
      To protect the videos, they only play on devices with secure video hardware.
      Please open this page in Chrome on an Android phone, or on an iPhone, iPad or Mac.
    </div></div></div>
  );

  return (
    <div className="player">
      {src && !shield ? (
        <iframe
          ref={frame}
          src={src}
          title={video.title}
          allow="encrypted-media; fullscreen; autoplay; accelerometer; gyroscope"
          allowFullScreen
          style={{ border: 0, width: "100%", height: "100%", display: "block" }}
        />
      ) : (
        !shield && <div className="player-empty">{error || "Loading secure player…"}</div>
      )}

      {shield && (
        <div className="shield">
          <h3>{shield.title}</h3>
          <p>{shield.text}</p>
          <button className="btn btn-sm" onClick={() => { setShield(null); api.play(video.id).then((r) => setSrc(r.src)).catch((e) => setError(e.message)); }}>Continue watching</button>
        </div>
      )}
    </div>
  );
}
