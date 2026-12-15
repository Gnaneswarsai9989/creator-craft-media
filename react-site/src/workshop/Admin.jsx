import React, { useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import { TopBar, Msg, Spinner, useToast } from "./ui.jsx";

const emptyForm = { title: "", module: "", order: 1, description: "", published: true };

export default function Admin() {
  const [me, setMe] = useState(undefined);
  useEffect(() => { api.me().then((s) => setMe(s.role === "admin" ? s : null)).catch(() => setMe(null)); }, []);
  const logout = async () => { await api.logout().catch(() => {}); setMe(null); };

  if (me === undefined) return <><TopBar /><Spinner /></>;
  if (!me) return <><TopBar /><AdminLogin onDone={setMe} /></>;
  return (
    <>
      <TopBar user="Admin" onLogout={logout}>
        <a href="/workshop" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">Open student page ↗</a>
      </TopBar>
      <Dashboard onExpired={() => setMe(null)} />
    </>
  );
}

function AdminLogin({ onDone }) {
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    try { onDone(await api.loginAdmin(pw)); } catch (e) { setErr(e.message); } finally { setBusy(false); }
  };
  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <div className="eyebrow">Admin</div>
        <h1>Workshop Admin</h1>
        <p className="sub">Enter the admin password to manage workshop videos.</p>
        <Msg>{err}</Msg>
        <div className="field"><label htmlFor="pw">Password</label><input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" required /></div>
        <button className="btn" disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
      </form>
    </div>
  );
}

function Dashboard({ onExpired }) {
  const [toast, toastNode] = useToast();
  const [videos, setVideos] = useState(null);
  const [listErr, setListErr] = useState("");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null); // video id
  const [source, setSource] = useState("upload"); // upload | link
  const [file, setFile] = useState(null);
  const [link, setLink] = useState("");
  const [progress, setProgress] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const handle = (e) => { if (e.status === 401) onExpired(); throw e; };

  const load = () => api.videos()
    .then(({ videos }) => { setVideos(videos); setListErr(""); return videos; })
    .catch((e) => { if (e.status === 401) onExpired(); else setListErr(e.message); });
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const modules = useMemo(() => [...new Set((videos || []).map((v) => v.module).filter(Boolean))], [videos]);
  const nextOrder = (list) => (list?.length ? Math.max(...list.map((v) => v.order || 0)) + 1 : 1);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const reset = (list = videos) => {
    setEditing(null); setForm({ ...emptyForm, order: nextOrder(list) }); setFile(null); setLink(""); setProgress(null);
  };
  useEffect(() => { if (videos && !editing && form.order === 1) setForm((f) => ({ ...f, order: nextOrder(videos) })); }, [videos]); // eslint-disable-line

  const startEdit = (v) => {
    setEditing(v.id);
    setForm({ title: v.title, module: v.module, order: v.order, description: v.description, published: v.published });
    setMsg({}); window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault(); setMsg({}); setBusy(true);
    try {
      if (editing) {
        await api.admin("update", { id: editing, ...form }).catch(handle);
        toast("Video updated");
      } else if (source === "upload") {
        if (!file) throw new Error("Choose a video file to upload.");
        const { upload } = await api.admin("upload", form).catch(handle);
        await uploadToVdoCipher(file, upload, setProgress);
        setMsg({ type: "ok", text: "Uploaded. VdoCipher is now processing it for secure playback. This takes a few minutes; click Refresh to check." });
      } else {
        if (!/^https:\/\//i.test(link.trim())) throw new Error("Paste a full https:// video link.");
        await api.admin("import", { url: link.trim(), ...form }).catch(handle);
        setMsg({ type: "ok", text: "VdoCipher is copying and processing the video. It will be ready in a few minutes; click Refresh to check." });
      }
      const list = await load();
      reset(list);
    } catch (err) {
      if (err) setMsg({ type: "err", text: err.message });
    } finally { setBusy(false); }
  };

  const togglePub = async (v) => {
    try {
      await api.admin("update", { id: v.id, ...v, published: !v.published }).catch(handle);
      setVideos((list) => list.map((x) => (x.id === v.id ? { ...x, published: !v.published } : x)));
      toast(!v.published ? "Now visible to students" : "Hidden from students");
    } catch (e) { toast(e.message); }
  };

  const remove = async (v) => {
    if (!confirm(`Delete "${v.title}"?\n\nThis permanently deletes the video from VdoCipher.`)) return;
    try {
      await api.admin("delete", { id: v.id }).catch(handle);
      if (editing === v.id) reset();
      toast("Video deleted"); load();
    } catch (e) { toast(e.message); }
  };

  const shown = (videos || []).filter((v) => !search || `${v.title} ${v.module}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="adm">
      <div className="adm-head">
        <div><div className="eyebrow">Workshop Portal</div><h1>Admin Dashboard</h1></div>
      </div>

      <section className="grid2">
        <form className="card" onSubmit={submit}>
          <h2>{editing ? "Edit video" : "Add a video"}</h2>
          <Msg type={msg.type}>{msg.text}</Msg>

          {!editing && (
            <>
              <div className="seg">
                <button type="button" className={source === "upload" ? "on" : ""} onClick={() => setSource("upload")}>Upload file</button>
                <button type="button" className={source === "link" ? "on" : ""} onClick={() => setSource("link")}>From a link</button>
              </div>
              {source === "upload" ? (
                <div className="field">
                  <label className="file-pick">
                    {file ? `🎬 ${file.name} (${(file.size / 1048576).toFixed(1)} MB)` : "Click to choose a video file"}
                    <input type="file" accept="video/*" onChange={(e) => {
                      const f = e.target.files[0]; setFile(f || null);
                      if (f && !form.title) setForm((x) => ({ ...x, title: f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ") }));
                    }} />
                  </label>
                  {progress !== null && <div className="bar"><i style={{ width: progress + "%" }} /></div>}
                  {progress !== null && <p className="hint">Uploading… {Math.round(progress)}%. Keep this tab open.</p>}
                </div>
              ) : (
                <div className="field">
                  <label htmlFor="link">Video link</label>
                  <input id="link" type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…/lesson.mp4" />
                  <p className="hint">A direct video link (.mp4). VdoCipher copies it and protects it.</p>
                </div>
              )}
            </>
          )}

          <div className="field"><label htmlFor="t">Title *</label><input id="t" value={form.title} onChange={set("title")} required placeholder="e.g. Day 1 — Camera basics" /></div>
          <div className="row2">
            <div className="field">
              <label htmlFor="m">Module / section</label>
              <input id="m" value={form.module} onChange={set("module")} list="mods" placeholder="e.g. Module 1: Shooting" />
              <datalist id="mods">{modules.map((m) => <option key={m} value={m} />)}</datalist>
            </div>
            <div className="field"><label htmlFor="o">Order</label><input id="o" type="number" value={form.order} onChange={set("order")} /></div>
          </div>
          <div className="field"><label htmlFor="d">Description</label><textarea id="d" value={form.description} onChange={set("description")} placeholder="What students will learn" /></div>
          <label className="check"><input type="checkbox" checked={form.published} onChange={set("published")} /> Visible to students</label>

          <div className="form-actions">
            {editing && <button type="button" className="btn btn-ghost" onClick={() => { reset(); setMsg({}); }}>Cancel</button>}
            <button className="btn" disabled={busy}>
              {busy ? "Working…" : editing ? "Save changes" : source === "upload" ? "Upload video" : "Add from link"}
            </button>
          </div>
        </form>

        <div className="card list-card">
          <div className="list-top">
            <h2>Videos <span className="hint">{videos ? `(${videos.length})` : ""}</span></h2>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" />
              <button className="btn btn-ghost btn-sm" onClick={load} type="button">Refresh</button>
            </div>
          </div>
          {listErr && <div style={{ padding: 22 }}><Msg>{listErr}</Msg></div>}
          {!videos && !listErr && <Spinner />}
          {videos && !shown.length && <div className="empty">{videos.length ? "No matches." : "No videos yet. Add your first one on the left."}</div>}
          {shown.map((v) => (
            <div className="rowi" key={v.id}>
              <div className="th">{v.order}{v.thumb && <img src={v.thumb} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />}</div>
              <div className="ri"><b>{v.title}</b><small>{v.module || "No module"} · #{v.order}{v.length ? ` · ${v.length < 60 ? v.length + " sec" : Math.round(v.length / 60) + " min"}` : ""}{!v.ready && <span style={{ color: "var(--amber)" }}> · {v.status === "PRE-Upload" ? "Upload not finished" : "Processing…"}</span>}</small></div>
              <button className={`pill ${v.published ? "on" : "off"}`} onClick={() => togglePub(v)} title="Click to change">{v.published ? "VISIBLE" : "HIDDEN"}</button>
              <div className="acts">
                <button className="btn btn-ghost btn-sm" onClick={() => startEdit(v)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(v)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
      {toastNode}
    </main>
  );
}

/* Upload straight from the browser to VdoCipher's storage, using the short-lived form our server got from VdoCipher.
   (Big files never pass through Vercel, which has a small request-size limit.) */
function uploadToVdoCipher(file, upload, onProgress) {
  const fd = new FormData();
  for (const k of ["policy", "key", "x-amz-signature", "x-amz-algorithm", "x-amz-date", "x-amz-credential"]) fd.append(k, upload[k]);
  fd.append("success_action_status", "201");
  fd.append("success_action_redirect", "");
  fd.append("file", file); // must be last
  onProgress(0);
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", upload.uploadLink);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress((e.loaded / e.total) * 100);
    xhr.onload = () => (xhr.status < 300 ? (onProgress(100), resolve()) : reject(new Error(`Upload failed (${xhr.status})`)));
    xhr.onerror = () => reject(new Error("Upload failed: network error. Check your internet and try again."));
    xhr.send(fd);
  });
}
