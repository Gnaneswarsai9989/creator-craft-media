import React, { useEffect, useRef, useState } from "react";
import { api } from "./api.js";

// VdoCipher's DRM player runs in an iframe. On devices with hardware DRM (most phones,
// Macs and Windows PCs in Chrome/Edge/Safari) screen recordings of it come out black.
const PLAYER_API = "https://player.vdocipher.com/v2/api.js";
const timeKey = (id) => `wk:t:${id}`;

let apiPromise = null;
function loadPlayerApi() {
  if (window.VdoPlayer) return Promise.resolve(window.VdoPlayer);
  apiPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PLAYER_API; s.async = true;
    s.onload = () => resolve(window.VdoPlayer); s.onerror = reject;
    document.head.appendChild(s);
  });
  return apiPromise;
}

export default function Player({ video, onProgress }) {
  const frame = useRef(null);
  const player = useRef(null);
  const [src, setSrc] = useState("");
  const [error, setError] = useState("");
  const [shield, setShield] = useState(null);

  /* ── Get a one-time DRM key for this video ── */
  useEffect(() => {
    if (!video) return;
    let cancelled = false;
    setSrc(""); setError("");
    api.play(video.id)
      .then(({ otp, playbackInfo }) => {
        if (!cancelled) setSrc(`https://player.vdocipher.com/v2/?${new URLSearchParams({ otp, playbackInfo, primaryColor: "38bdf8" })}`);
      })
      .catch((e) => !cancelled && setError(e.message));
    return () => { cancelled = true; };
  }, [video?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Hook into the player: resume position + progress ── */
  useEffect(() => {
    if (!src || !frame.current) return;
    let stop = () => {};
    loadPlayerApi().then((VdoPlayer) => {
      const p = VdoPlayer.getInstance(frame.current);
      player.current = p;
      const v = p.video;
      const resume = Number(localStorage.getItem(timeKey(video.id)) || 0);
      const onMeta = () => { if (resume > 5 && resume < v.duration - 5) v.currentTime = resume; };
      let last = 0;
      const onTime = () => {
        if (!v.duration || Date.now() - last < 5000) return;
        last = Date.now();
        localStorage.setItem(timeKey(video.id), v.currentTime);
        onProgress(video.id, Math.min(100, (v.currentTime / v.duration) * 100));
      };
      const onEnd = () => onProgress(video.id, 100);
      v.addEventListener("loadedmetadata", onMeta);
      v.addEventListener("timeupdate", onTime);
      v.addEventListener("ended", onEnd);
      stop = () => {
        v.removeEventListener?.("loadedmetadata", onMeta);
        v.removeEventListener?.("timeupdate", onTime);
        v.removeEventListener?.("ended", onEnd);
      };
    }).catch(() => { /* player still works without the API; only resume/progress are lost */ });
    return () => { stop(); player.current = null; };
  }, [src]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Page protection: cover + pause when leaving, block save/print/devtools/screenshot keys ── */
  useEffect(() => {
    const pause = () => { try { player.current?.video?.pause(); } catch { /* ignore */ } };
    const cover = (title, text) => { pause(); setShield({ title, text }); };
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

  return (
    <div className="player">
      {src ? (
        <iframe
          ref={frame}
          src={src}
          title={video.title}
          allow="encrypted-media; fullscreen; autoplay"
          allowFullScreen
          style={{ border: 0, width: "100%", height: "100%", display: "block" }}
        />
      ) : (
        <div className="player-empty">{error || "Loading secure player…"}</div>
      )}

      {shield && (
        <div className="shield">
          <h3>{shield.title}</h3>
          <p>{shield.text}</p>
          <button className="btn btn-sm" onClick={() => setShield(null)}>Continue watching</button>
        </div>
      )}
    </div>
  );
}
