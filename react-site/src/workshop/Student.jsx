import React, { useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import { TopBar, Msg, Spinner } from "./ui.jsx";
import Player from "./Player.jsx";

const pctKey = (id) => `wk:pct:${id}`;
const getPct = (id) => Number(localStorage.getItem(pctKey(id)) || 0);

export default function Student() {
  const [me, setMe] = useState(undefined); // undefined = loading, null = logged out
  const [videos, setVideos] = useState(null);
  const [current, setCurrent] = useState(null);
  const [error, setError] = useState("");
  const [, rerender] = useState(0);

  useEffect(() => {
    api.me().then(setMe).catch(() => setMe(null));
  }, []);

  useEffect(() => {
    if (!me) return;
    api.videos()
      .then(({ videos }) => {
        setVideos(videos);
        const last = localStorage.getItem("wk:last");
        setCurrent(videos.find((v) => v.id === last) || videos[0] || null);
      })
      .catch((e) => (e.status === 401 ? setMe(null) : setError(e.message)));
  }, [me]);

  const pick = (v) => {
    setCurrent(v);
    localStorage.setItem("wk:last", v.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const logout = async () => { await api.logout().catch(() => {}); setMe(null); setVideos(null); setCurrent(null); };

  if (me === undefined) return <><TopBar /><Spinner /></>;
  if (!me) return <><TopBar /><Login onDone={setMe} /></>;

  return (
    <div className="protected">
      <TopBar onLogout={logout} />
      {error && <div className="center-note"><Msg>{error}</Msg></div>}
      {!videos && !error && <Spinner />}
      {videos && (
        <main className="wk">
          <section>
            <Player
              key={current?.id || "none"}
              video={current}
              onProgress={(id, pct) => { if (pct > getPct(id)) { localStorage.setItem(pctKey(id), pct); rerender((n) => n + 1); } }}
            />
            <div className="now">
              {current?.module && <div className="mod">{current.module}</div>}
              <h1>{current ? current.title : "No lessons yet"}</h1>
              {current?.description && <p>{current.description}</p>}
              <p className="notice">
                These workshop videos are for enrolled students only.
                Recording, downloading or sharing them, or sharing the access code, is not allowed.
              </p>
            </div>
          </section>
          <Playlist videos={videos} current={current} onPick={pick} />
        </main>
      )}
    </div>
  );
}

function Playlist({ videos, current, onPick }) {
  const rows = useMemo(() => {
    const out = []; let mod = null;
    videos.forEach((v, i) => {
      if (v.module !== mod) { mod = v.module; if (mod) out.push({ head: mod }); }
      out.push({ v, i });
    });
    return out;
  }, [videos]);

  return (
    <aside className="list">
      <div className="list-head">
        <h2>Workshop Lessons</h2>
        <span>{videos.length} lesson{videos.length === 1 ? "" : "s"}</span>
      </div>
      <div className="list-body">
        {!videos.length && <p className="hint" style={{ padding: 16 }}>No lessons yet. Check back soon.</p>}
        {rows.map((r) => r.head ? (
          <div className="mod-title" key={"h" + r.head}>{r.head}</div>
        ) : (
          <button key={r.v.id} className={`item${current?.id === r.v.id ? " active" : ""}`} onClick={() => onPick(r.v)}>
            <div className="thumb">
              <span className="num">{r.i + 1}</span>
              {r.v.thumb && <img src={r.v.thumb} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />}
              <div className="prog" style={{ width: getPct(r.v.id) + "%" }} />
            </div>
            <div className="item-txt">
              <b>{r.v.title}</b>
              <small>{getPct(r.v.id) >= 95 ? "✓ Watched" : getPct(r.v.id) > 0 ? `${Math.round(getPct(r.v.id))}% watched` : "Not started"}</small>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}

function Login({ onDone }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    try { onDone(await api.loginStudent(code)); }
    catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <div className="eyebrow">Students Only</div>
        <h1>Workshop Videos</h1>
        <p className="sub">Enter the access code given to you by Creative Craft Media.</p>
        <Msg>{err}</Msg>
        <div className="field"><label htmlFor="c">Access code</label><input id="c" value={code} onChange={(e) => setCode(e.target.value)} type="password" autoComplete="off" required autoFocus /></div>
        <button className="btn" disabled={busy}>{busy ? "Checking…" : "Watch videos"}</button>
        <p className="hint" style={{ textAlign: "center", marginTop: 16 }}>Don't have a code? Contact us on WhatsApp.</p>
      </form>
    </div>
  );
}
