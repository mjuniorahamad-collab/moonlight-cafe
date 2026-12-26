"use client";
import { useState } from "react";
import { waLink } from "../lib/site";

const EVENTS = [
  "Birthday Party",
  "Anniversary",
  "Sangeet & Ring Ceremony",
  "Mehendi",
  "Baby Shower",
  "Naming Ceremony",
  "Kitty Party",
  "Family Get-together",
  "Corporate Dinner",
  "Other",
];

export default function LeadForm() {
  const [f, setF] = useState({
    name: "",
    phone: "",
    event_type: "Birthday Party",
    date: "",
    guests: "",
    message: "",
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  function set(k) {
    return (e) => setF({ ...f, [k]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "event", ...f }),
      });
      const j = await r.json();
      if (j.ok) setSent(true);
      else setErr(j.error || "Something went wrong");
    } catch {
      setErr("Network error — please try again");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="ok-box" style={{ marginTop: 14 }}>
        ✅ Enquiry received! Our celebrations team will call you shortly. For an instant
        response:
        <div className="btnrow">
          <a
            className="btn"
            href={waLink(
              `Hi! I just sent an enquiry for a ${f.event_type}${f.date ? " on " + f.date : ""}. Name: ${f.name}`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="frm" onSubmit={submit}>
      {err && <div className="err-box">{err}</div>}
      <div className="frm-grid">
        <div>
          <label className="lbl">Your Name *</label>
          <input
            className="inp"
            required
            minLength={2}
            value={f.name}
            onChange={set("name")}
            placeholder="Name"
          />
        </div>
        <div>
          <label className="lbl">Phone *</label>
          <input
            className="inp"
            required
            inputMode="tel"
            pattern="[0-9+ \-]{10,15}"
            value={f.phone}
            onChange={set("phone")}
            placeholder="10-digit mobile"
          />
        </div>
      </div>
      <div className="frm-grid">
        <div>
          <label className="lbl">Occasion</label>
          <select className="inp" value={f.event_type} onChange={set("event_type")}>
            {EVENTS.map((e2) => (
              <option key={e2}>{e2}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="lbl">Event Date</label>
          <input className="inp" type="date" value={f.date} onChange={set("date")} />
        </div>
      </div>
      <div>
        <label className="lbl">Approx. Guests</label>
        <input
          className="inp"
          inputMode="numeric"
          value={f.guests}
          onChange={set("guests")}
          placeholder="e.g. 150"
        />
      </div>
      <div>
        <label className="lbl">Message (optional)</label>
        <textarea
          className="inp"
          value={f.message}
          onChange={set("message")}
          placeholder="Lawn/hall, decor, food preferences…"
        />
      </div>
      <button className="btn" disabled={busy} type="submit">
        {busy ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
