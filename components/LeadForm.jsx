"use client";
import { useId, useState } from "react";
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
  const uid = useId();
  const fieldId = (name) => `${uid}-${name}`;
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
    return (e) => setF((current) => ({ ...current, [k]: e.target.value }));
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
      <div className="ok-box" role="status" style={{ marginTop: 14 }}>
        ✅ Enquiry received! Our celebrations team will call you shortly. For an instant response:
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
    <form className="frm" onSubmit={submit} aria-label="Celebration enquiry">
      {err && (
        <div className="err-box" role="alert">
          {err}
        </div>
      )}
      <div className="frm-grid">
        <div>
          <label className="lbl" htmlFor={fieldId("name")}>
            Your Name *
          </label>
          <input
            id={fieldId("name")}
            name="name"
            autoComplete="name"
            className="inp"
            required
            minLength={2}
            value={f.name}
            onChange={set("name")}
            placeholder="Name"
          />
        </div>
        <div>
          <label className="lbl" htmlFor={fieldId("phone")}>
            Phone *
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            autoComplete="tel"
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
          <label className="lbl" htmlFor={fieldId("event-type")}>
            Occasion
          </label>
          <select
            id={fieldId("event-type")}
            name="event_type"
            className="inp"
            value={f.event_type}
            onChange={set("event_type")}
          >
            {EVENTS.map((event) => (
              <option key={event}>{event}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="lbl" htmlFor={fieldId("date")}>
            Event Date (optional)
          </label>
          <input
            id={fieldId("date")}
            name="event_date"
            aria-label="Event date"
            className="inp"
            type="date"
            value={f.date}
            onChange={set("date")}
          />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor={fieldId("guests")}>
          Approx. Guests (optional)
        </label>
        <input
          id={fieldId("guests")}
          name="guests"
          inputMode="numeric"
          className="inp"
          value={f.guests}
          onChange={set("guests")}
          placeholder="e.g. 150"
        />
      </div>
      <div>
        <label className="lbl" htmlFor={fieldId("message")}>
          Message (optional)
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          className="inp"
          value={f.message}
          onChange={set("message")}
          placeholder="Lawn/hall, decor, food preferences…"
        />
      </div>
      <button className="btn" disabled={busy} aria-busy={busy} type="submit">
        {busy ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
