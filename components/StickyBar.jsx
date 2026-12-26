"use client";
import { useEffect, useState } from "react";
import { waLink } from "../lib/site";

const SLOTS = ["12:30 PM", "1:30 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"];
const EMPTY = { name: "", phone: "", date: "", slot: "7:00 PM", guests: "2", note: "" };

export default function StickyBar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setOpen(true);
    window.addEventListener("open-book", fn);
    return () => window.removeEventListener("open-book", fn);
  }, []);

  return (
    <>
      <div className="stickybar noprint">
        <a className="sb sb-call" href={`tel:+919520961612`}>
          📞 Call
        </a>
        <a
          className="sb sb-wa"
          href={waLink("Hi! I want to book a table at Ajay Moonlit Resort & Restaurant.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <button className="sb sb-book" type="button" onClick={() => setOpen(true)}>
          Book Table
        </button>
      </div>
      {open && <BookModal onClose={() => setOpen(false)} />}
    </>
  );
}

function BookModal({ onClose }) {
  const [f, setF] = useState(EMPTY);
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
        body: JSON.stringify({
          type: "table",
          name: f.name,
          phone: f.phone,
          event_date: f.date,
          guests: f.guests,
          message: `Slot: ${f.slot}${f.note ? " — " + f.note : ""}`,
        }),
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

  return (
    <div
      className="mwrap"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mcard">
        <div className="mhead">
          <div className="mtitle">Book a Table</div>
          <button className="mx" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        {sent ? (
          <div>
            <div className="ok-box">
              ✅ Thank you! Your table request is received — our team will confirm by calling you
              shortly.
            </div>
            <div className="btnrow">
              <a
                className="btn"
                href={waLink(
                  `Hi! I just requested a table — ${f.name}, ${f.guests} guests, ${f.date || "date TBD"}, ${f.slot}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Confirm on WhatsApp
              </a>
              <button className="btn-ghost" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <form className="frm" onSubmit={submit}>
            {err && <div className="err-box">{err}</div>}
            <div className="frm-grid">
              <div>
                <label className="lbl">Name</label>
                <input
                  className="inp"
                  required
                  minLength={2}
                  value={f.name}
                  onChange={set("name")}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="lbl">Phone</label>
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
                <label className="lbl">Date</label>
                <input className="inp" type="date" value={f.date} onChange={set("date")} />
              </div>
              <div>
                <label className="lbl">Guests</label>
                <input
                  className="inp"
                  type="number"
                  min="1"
                  max="200"
                  value={f.guests}
                  onChange={set("guests")}
                />
              </div>
            </div>
            <div>
              <label className="lbl">Preferred Slot</label>
              <select className="inp" value={f.slot} onChange={set("slot")}>
                {SLOTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="lbl">Note (optional)</label>
              <input
                className="inp"
                value={f.note}
                onChange={set("note")}
                placeholder="Birthday cake, window seat…"
              />
            </div>
            <button className="btn" disabled={busy} type="submit">
              {busy ? "Sending…" : "Request Table"}
            </button>
            <p className="hint">
              Prefer WhatsApp?{" "}
              <a
                style={{ color: "var(--gold2)" }}
                href={waLink("Hi! I want to book a table at Ajay Moonlit Resort & Restaurant.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us directly
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
