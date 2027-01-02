"use client";
import { useCallback, useEffect, useState } from "react";
import { waLink } from "../../lib/site";

const TABS = [
  ["dash", "Dashboard"],
  ["leads", "Bookings & Leads"],
  ["menu", "Menu"],
  ["gallery", "Gallery"],
  ["settings", "Timings & Notice"],
  ["pass", "Password"],
];
const STATUSES = ["New", "Contacted", "Confirmed", "Done"];
const NEXT_STATUS = { New: "Contacted", Contacted: "Confirmed", Confirmed: "Done" };
const TAGS = ["Exterior", "Lawn", "Halls", "Food", "Events"];

function fmtDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function AdminPage() {
  const [me, setMe] = useState(undefined);
  const [tab, setTab] = useState("dash");

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/auth", { cache: "no-store" });
      const j = await r.json();
      setMe(j.authed ? j.admin : null);
    } catch {
      setMe(null);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  if (me === undefined)
    return (
      <div className="adm">
        <p className="sub">Loading…</p>
      </div>
    );
  if (!me) return <Login onOk={load} />;

  return (
    <div className="adm">
      <div className="adm-head">
        <h1 className="adm-title">
          Moonlit <span>Admin</span>
        </h1>
        <button
          className="mini-btn dark"
          onClick={async () => {
            await fetch("/api/auth", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "logout" }),
            });
            setMe(null);
          }}
        >
          Log out
        </button>
      </div>
      <div className="adm-nav noprint">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            className={"chip" + (tab === id ? " on" : "")}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "dash" && <Dash go={setTab} />}
      {tab === "leads" && <Leads />}
      {tab === "menu" && <MenuAdm />}
      {tab === "gallery" && <GalleryAdm />}
      {tab === "settings" && <SettingsAdm />}
      {tab === "pass" && <PassAdm />}
    </div>
  );
}

function Login({ onOk }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", password: pw }),
      });
      const j = await r.json();
      if (j.ok) onOk();
      else setErr(j.error || "Login failed");
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="adm">
      <form className="login-box" onSubmit={submit}>
        <h1>
          Moonlit <span style={{ color: "var(--gold)" }}>Admin</span>
        </h1>
        <p className="sub" style={{ marginBottom: 16 }}>
          Owner control panel — private
        </p>
        {err && (
          <div className="err-box" role="alert" style={{ marginBottom: 12 }}>
            {err}
          </div>
        )}
        <label className="lbl" htmlFor="admin-password">
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          autoComplete="current-password"
          className="inp"
          type="password"
          required
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Enter admin password"
        />
        <button className="btn" style={{ marginTop: 14 }} disabled={busy} aria-busy={busy} type="submit">
          {busy ? "Checking…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}

function Dash({ go }) {
  const [d, setD] = useState(null);
  useEffect(() => {
    fetch("/api/stats", { cache: "no-store" })
      .then((r) => r.json())
      .then(setD)
      .catch(() => {});
  }, []);
  if (!d) return <p className="sub">Loading…</p>;
  return (
    <div>
      <div className="stat-grid">
        <div className="stat">
          <div className="stat-n">{d.leadsNew}</div>
          <div className="stat-l">New Enquiries</div>
        </div>
        <div className="stat">
          <div className="stat-n">{d.leadsToday}</div>
          <div className="stat-l">Today</div>
        </div>
        <div className="stat">
          <div className="stat-n">{d.leadsConfirmed}</div>
          <div className="stat-l">Confirmed</div>
        </div>
        <div className="stat">
          <div className="stat-n">{d.leadsTotal}</div>
          <div className="stat-l">Total Leads</div>
        </div>
        <div className="stat">
          <div className="stat-n">{d.menuActive}</div>
          <div className="stat-l">Menu Items</div>
        </div>
        <div className="stat">
          <div className="stat-n">{d.galleryCount}</div>
          <div className="stat-l">Gallery</div>
        </div>
      </div>
      <div className="acard">
        <h3 style={{ marginTop: 0 }}>Latest Enquiries</h3>
        <div className="alist">
          {d.recent.length === 0 && (
            <p className="sub">No enquiries yet — website form test karke dekh sakte ho.</p>
          )}
          {d.recent.map((l) => (
            <div className="lead-card" key={l.id}>
              <div className="lead-top">
                <div>
                  <p className="lead-name">
                    {l.name} · {l.phone}
                  </p>
                  <p className="lmeta">
                    {l.type === "event"
                      ? `${l.event_type || "Event"}${l.event_date ? " — " + l.event_date : ""}${
                          l.guests ? " — " + l.guests + " guests" : ""
                        }`
                      : "Table booking"}
                  </p>
                </div>
                <span className={"status-pill st-" + l.status.toLowerCase()}>{l.status}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="btnrow">
          <button className="mini-btn" onClick={() => go("leads")}>
            Manage all →
          </button>
        </div>
      </div>
    </div>
  );
}

function Leads() {
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState("All");
  const load = useCallback(async () => {
    const r = await fetch("/api/leads", { cache: "no-store" });
    const j = await r.json();
    setRows(j.leads || []);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  async function advance(l) {
    const next = NEXT_STATUS[l.status];
    if (!next) return;
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: l.id, status: next }),
    });
    load();
  }
  async function remove(l) {
    if (!confirm("Delete this enquiry?")) return;
    await fetch("/api/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: l.id }),
    });
    load();
  }

  if (!rows) return <p className="sub">Loading…</p>;
  const shown = filter === "All" ? rows : rows.filter((r) => r.status === filter);
  return (
    <div>
      <div className="chips noprint" style={{ paddingTop: 0 }}>
        {["All", ...STATUSES].map((s) => (
          <button
            key={s}
            className={"chip" + (filter === s ? " on" : "")}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="alist">
        {shown.length === 0 && <p className="sub">Koi enquiry nahi mili.</p>}
        {shown.map((l) => (
          <div className="lead-card" key={l.id}>
            <div className="lead-top">
              <div>
                <p className="lead-name">
                  {l.name} ·{" "}
                  <a
                    href={`tel:${l.phone.length > 10 ? l.phone : "+91" + l.phone}`}
                    style={{ color: "var(--gold2)" }}
                  >
                    {l.phone}
                  </a>
                </p>
                <p className="lmeta">
                  <span>
                    {l.type === "event" ? `🎉 ${l.event_type || "Event"}` : "🍽 Table booking"} ·{" "}
                    {fmtDate(l.created_at)}
                  </span>
                  {l.event_date && <span>📅 Event date: {l.event_date}</span>}
                  {l.guests && <span>👥 {l.guests} guests</span>}
                  {l.message && <span>💬 {l.message}</span>}
                </p>
              </div>
              <span className={"status-pill st-" + l.status.toLowerCase()}>{l.status}</span>
            </div>
            <div className="btnrow">
              <a className="mini-btn" href={`tel:${l.phone.length > 10 ? l.phone : "+91" + l.phone}`}>
                📞 Call
              </a>
              <a
                className="mini-btn wa"
                href={waLink(
                  `Hello ${l.name}! Ajay Moonlit Resort & Restaurant side se message — aapki enquiry (${
                    l.type === "event" ? l.event_type || "event" : "table booking"
                  }) ke liye.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              {NEXT_STATUS[l.status] && (
                <button className="mini-btn" onClick={() => advance(l)}>
                  → {NEXT_STATUS[l.status]}
                </button>
              )}
              <button className="mini-btn danger" onClick={() => remove(l)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuAdm() {
  const [cats, setCats] = useState([]);
  const [items, setItems] = useState([]);
  const [newCat, setNewCat] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    id: null,
    category_id: "",
    name: "",
    price: "",
    description: "",
    is_veg: 1,
    is_special: 0,
    sold_out: 0,
    active: 1,
  });

  const load = useCallback(async () => {
    const r = await fetch("/api/menu?admin=1", { cache: "no-store" });
    const j = await r.json();
    setCats(j.categories || []);
    setItems(j.items || []);
    setForm((f) => ({
      ...f,
      category_id: f.category_id || String((j.categories || [])[0]?.id || ""),
    }));
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  function edit(it) {
    setForm({
      id: it.id,
      category_id: String(it.category_id),
      name: it.name,
      price: String(it.price),
      description: it.description || "",
      is_veg: Number(it.is_veg),
      is_special: Number(it.is_special),
      sold_out: Number(it.sold_out),
      active: Number(it.active),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function reset() {
    setForm({
      id: null,
      category_id: String(cats[0]?.id || ""),
      name: "",
      price: "",
      description: "",
      is_veg: 1,
      is_special: 0,
      sold_out: 0,
      active: 1,
    });
  }
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    const payload = { ...form, price: Number(form.price || 0) };
    await fetch("/api/menu", {
      method: form.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    reset();
    await load();
    setBusy(false);
  }
  async function patch(id, fields) {
    await fetch("/api/menu", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...fields }),
    });
    load();
  }
  async function remove(it) {
    if (!confirm(`Delete "${it.name}"?`)) return;
    await fetch("/api/menu", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: it.id }),
    });
    load();
  }
  async function addCat(e) {
    e.preventDefault();
    if (!newCat.trim()) return;
    const r = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCat.trim() }),
    });
    const j = await r.json();
    if (!j.ok) alert(j.error || "Could not add category");
    setNewCat("");
    load();
  }
  async function delCat(c) {
    if (!confirm(`Delete category "${c.name}"?`)) return;
    const r = await fetch("/api/categories", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: c.id }),
    });
    const j = await r.json();
    if (!j.ok) alert(j.error || "Cannot delete");
    load();
  }

  return (
    <div>
      <div className="acard">
        <h3 style={{ marginTop: 0 }}>{form.id ? "Edit Item" : "Add Menu Item"}</h3>
        <form className="frm" onSubmit={save}>
          <div className="frm-grid">
            <div>
              <label className="lbl">Category</label>
              <select
                className="inp"
                aria-label="Menu category"
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              >
                {cats.map((c) => (
                  <option key={c.id} value={String(c.id)}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="lbl">Name</label>
              <input
                className="inp"
                aria-label="Dish name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Dish name"
              />
            </div>
          </div>
          <div className="frm-grid">
            <div>
              <label className="lbl">Price (₹)</label>
              <input
                className="inp"
                aria-label="Dish price in rupees"
                required
                inputMode="numeric"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="e.g. 249"
              />
            </div>
            <div>
              <label className="lbl">Description</label>
              <input
                className="inp"
                aria-label="Dish description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="short line (optional)"
              />
            </div>
          </div>
          <div className="rowflex">
            <button
              type="button"
              className={"toggle" + (Number(form.is_veg) ? " on gr" : "")}
              onClick={() => setForm({ ...form, is_veg: Number(form.is_veg) ? 0 : 1 })}
            >
              {Number(form.is_veg) ? "● Veg" : "▲ Non-Veg"}
            </button>
            <button
              type="button"
              className={"toggle" + (Number(form.is_special) ? " on" : "")}
              onClick={() => setForm({ ...form, is_special: Number(form.is_special) ? 0 : 1 })}
            >
              ★ Chef&rsquo;s Special
            </button>
            <button
              type="button"
              className={"toggle" + (Number(form.sold_out) ? " on rd" : "")}
              onClick={() => setForm({ ...form, sold_out: Number(form.sold_out) ? 0 : 1 })}
            >
              Sold Out
            </button>
            <button
              type="button"
              className={"toggle" + (Number(form.active) ? " on gr" : "")}
              onClick={() => setForm({ ...form, active: Number(form.active) ? 0 : 1 })}
            >
              Active
            </button>
          </div>
          <div className="btnrow">
            <button className="btn" disabled={busy} type="submit">
              {busy ? "Saving…" : form.id ? "Save Changes" : "Add Item"}
            </button>
            {form.id && (
              <button className="btn-ghost" type="button" onClick={reset}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="acard">
        <h3 style={{ marginTop: 0 }}>Categories</h3>
        <div className="rowflex">
          {cats.map((c) => (
            <span key={c.id} className="chip">
              {c.name}
              <button
                className="mini-btn danger"
                style={{ marginLeft: 6, padding: "3px 9px" }}
                onClick={() => delCat(c)}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
        <form className="rowflex" style={{ marginTop: 12 }} onSubmit={addCat}>
          <input
            className="inp"
            aria-label="New category name"
            style={{ maxWidth: 240 }}
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            placeholder="New category name"
          />
          <button className="mini-btn" type="submit">
            + Add Category
          </button>
        </form>
      </div>

      <div className="alist">
        {cats.map((c) => (
          <div className="acard" key={c.id}>
            <h3 style={{ marginTop: 0 }}>{c.name}</h3>
            <div className="alist">
              {items
                .filter((i) => String(i.category_id) === String(c.id))
                .map((it) => (
                  <div className="lead-card" key={it.id}>
                    <div className="lead-top">
                      <div>
                        <p className="lead-name">
                          {it.name} <span style={{ color: "var(--gold2)" }}>₹{it.price}</span>
                        </p>
                        {it.description && <p className="lmeta">{it.description}</p>}
                      </div>
                      <div className="rowflex">
                        <button
                          className={"toggle" + (Number(it.is_veg) ? " on gr" : "")}
                          onClick={() => patch(it.id, { is_veg: Number(it.is_veg) ? 0 : 1 })}
                        >
                          {Number(it.is_veg) ? "Veg" : "NonVeg"}
                        </button>
                        <button
                          className={"toggle" + (Number(it.is_special) ? " on" : "")}
                          onClick={() =>
                            patch(it.id, { is_special: Number(it.is_special) ? 0 : 1 })
                          }
                        >
                          ★
                        </button>
                        <button
                          className={"toggle" + (Number(it.sold_out) ? " on rd" : "")}
                          onClick={() => patch(it.id, { sold_out: Number(it.sold_out) ? 0 : 1 })}
                        >
                          Sold Out
                        </button>
                        <button
                          className={"toggle" + (Number(it.active) ? " on gr" : "")}
                          onClick={() => patch(it.id, { active: Number(it.active) ? 0 : 1 })}
                        >
                          Active
                        </button>
                      </div>
                    </div>
                    <div className="btnrow">
                      <button className="mini-btn dark" onClick={() => edit(it)}>
                        Edit
                      </button>
                      <button className="mini-btn danger" onClick={() => remove(it)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              {items.filter((i) => String(i.category_id) === String(c.id)).length === 0 && (
                <p className="sub">No items — add above.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryAdm() {
  const [rows, setRows] = useState(null);
  const [tag, setTag] = useState("Exterior");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = useCallback(async () => {
    const r = await fetch("/api/gallery", { cache: "no-store" });
    const j = await r.json();
    setRows(j.items || []);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  async function upload(e) {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (!files.length) return;
    setBusy(true);
    setError("");
    setNotice("");
    const fd = new FormData();
    for (const file of files) fd.append("files", file);
    fd.append("tag", tag);
    try {
      const r = await fetch("/api/gallery", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Upload failed");
      input.value = "";
      await load();
      setNotice(`${j.count || files.length} photo${(j.count || files.length) === 1 ? "" : "s"} uploaded.`);
    } catch (err) {
      setError(err.message || "Upload failed — please try again");
    } finally {
      setBusy(false);
    }
  }
  async function patch(id, fields) {
    setError("");
    try {
      const r = await fetch("/api/gallery", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...fields }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Could not save this photo");
      await load();
    } catch (err) {
      setError(err.message || "Could not save this photo");
    }
  }
  async function remove(it) {
    if (!confirm("Delete this photo?")) return;
    setError("");
    try {
      const r = await fetch("/api/gallery", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: it.id }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Could not delete this photo");
      await load();
      setNotice("Photo deleted.");
    } catch (err) {
      setError(err.message || "Could not delete this photo");
    }
  }

  if (!rows) return <p className="sub">Loading…</p>;
  return (
    <div>
      <div className="acard">
        <h3 style={{ marginTop: 0 }}>Upload Photos</h3>
        {error && (
          <div className="err-box" role="alert" style={{ marginBottom: 12 }}>
            {error}
          </div>
        )}
        {notice && (
          <div className="ok-box" role="status" style={{ marginBottom: 12 }}>
            {notice}
          </div>
        )}
        <div className="rowflex" style={{ marginBottom: 12 }}>
          <span className="lbl" style={{ margin: 0 }}>
            Tag:
          </span>
          <select
            className="inp"
            aria-label="Gallery photo tag"
            style={{ maxWidth: 180 }}
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          >
            {TAGS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <input
          className="inp"
          type="file"
          aria-label="Upload gallery photos"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          multiple
          onChange={upload}
          disabled={busy}
        />
        {busy && <p className="hint">Uploading…</p>}
        <p className="hint" style={{ marginTop: 8 }}>
          JPG, PNG, WebP, GIF or AVIF — maximum 10 MB per photo.
        </p>
        <p className="hint" style={{ marginTop: 8 }}>
          Production mode (deploy ke baad) uploads Cloudinary par jayengi — preview mein locally
          save hoti hain.
        </p>
      </div>
      <div className="img-grid">
        {rows.map((it) => (
          <div className="img-card" key={it.id}>
            <img src={it.url} alt={it.title || ""} loading="lazy" decoding="async" />
            <div className="ic-body">
              <input
                className="inp"
                aria-label="Gallery photo title"
                defaultValue={it.title || ""}
                onBlur={(e) => {
                  if (e.target.value !== (it.title || "")) patch(it.id, { title: e.target.value });
                }}
                placeholder="Title"
              />
              <select
                className="inp"
                aria-label="Gallery photo category"
                value={it.tag || "Exterior"}
                onChange={(e) => patch(it.id, { tag: e.target.value })}
              >
                {TAGS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <div className="rowflex">
                <button
                  className="mini-btn dark"
                  onClick={() => patch(it.id, { sort_order: Number(it.sort_order) - 1.5 })}
                >
                  ↑
                </button>
                <button
                  className="mini-btn dark"
                  onClick={() => patch(it.id, { sort_order: Number(it.sort_order) + 1.5 })}
                >
                  ↓
                </button>
                <button className="mini-btn danger" onClick={() => remove(it)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsAdm() {
  const [f, setF] = useState(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) =>
        setF({
          hours_text: j.hours_text || "",
          notice_text: j.notice_text || "",
          notice_visible: Number(j.notice_visible),
        })
      )
      .catch(() => {});
  }, []);
  if (!f) return <p className="sub">Loading…</p>;
  async function save(e) {
    e.preventDefault();
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(f),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }
  return (
    <form className="acard" onSubmit={save}>
      <h3 style={{ marginTop: 0 }}>Timings</h3>
      <input
        className="inp"
        aria-label="Opening hours"
        value={f.hours_text}
        onChange={(e) => setF({ ...f, hours_text: e.target.value })}
        placeholder="Mon–Sun: 12:00 PM – 12:00 AM"
      />
      <p className="hint">Owner se exact timings confirm karke final set karo.</p>
      <h3 style={{ margin: "20px 0 0" }}>Notice Banner</h3>
      <p className="hint">
        Home page top par gold banner dikhega — sirf owner-confirmed notice likho.
      </p>
      <input
        className="inp"
        aria-label="Notice banner text"
        value={f.notice_text}
        onChange={(e) => setF({ ...f, notice_text: e.target.value })}
        placeholder="Notice text"
        style={{ marginTop: 10 }}
      />
      <div className="rowflex" style={{ marginTop: 12 }}>
        <button
          type="button"
          className={"toggle" + (f.notice_visible ? " on" : "")}
          onClick={() => setF({ ...f, notice_visible: f.notice_visible ? 0 : 1 })}
        >
          {f.notice_visible ? "Visible" : "Hidden"}
        </button>
      </div>
      <div className="btnrow">
        <button className="btn" type="submit">
          Save Settings
        </button>
        {saved && (
          <span className="ok-box" style={{ padding: "8px 14px" }}>
            ✅ Saved
          </span>
        )}
      </div>
    </form>
  );
}

function PassAdm() {
  const [f, setF] = useState({ current: "", next: "", confirm: "" });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (f.next !== f.confirm) {
      setErr("New password dono fields mein same honi chahiye");
      return;
    }
    const r = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "password", current: f.current, next: f.next }),
    });
    const j = await r.json();
    if (j.ok) {
      setOk(true);
      setF({ current: "", next: "", confirm: "" });
    } else setErr(j.error || "Failed");
  }
  return (
    <form className="acard" onSubmit={submit} style={{ maxWidth: 460 }}>
      <h3 style={{ marginTop: 0 }}>Change Password</h3>
      {err && (
        <div className="err-box" style={{ marginBottom: 12 }}>
          {err}
        </div>
      )}
      {ok && (
        <div className="ok-box" style={{ marginBottom: 12 }}>
          ✅ Password changed!
        </div>
      )}
      <div className="frm">
        <div>
          <label className="lbl">Current Password</label>
          <input
            className="inp"
            aria-label="Current password"
            autoComplete="current-password"
            type="password"
            required
            value={f.current}
            onChange={(e) => setF({ ...f, current: e.target.value })}
          />
        </div>
        <div>
          <label className="lbl">New Password (min 8 chars)</label>
          <input
            className="inp"
            aria-label="New password"
            autoComplete="new-password"
            type="password"
            required
            minLength={8}
            value={f.next}
            onChange={(e) => setF({ ...f, next: e.target.value })}
          />
        </div>
        <div>
          <label className="lbl">Confirm New</label>
          <input
            className="inp"
            aria-label="Confirm new password"
            autoComplete="new-password"
            type="password"
            required
            value={f.confirm}
            onChange={(e) => setF({ ...f, confirm: e.target.value })}
          />
        </div>
        <button className="btn" type="submit">
          Update Password
        </button>
      </div>
    </form>
  );
}
