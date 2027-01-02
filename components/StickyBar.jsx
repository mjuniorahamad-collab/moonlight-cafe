"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE, waLink } from "../lib/site";
import { CalendarIcon, ChatIcon, PhoneIcon } from "./Icons";

const SLOTS = ["12:30 PM", "1:30 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"];
const EMPTY = { name: "", phone: "", date: "", slot: "7:00 PM", guests: "2", note: "" };

export default function StickyBar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const fn = () => setOpen(true);
    window.addEventListener("open-book", fn);
    return () => window.removeEventListener("open-book", fn);
  }, []);

  return (
    <>
      <div className="stickybar noprint" aria-label="Quick actions">
        <a className="sb sb-call" href={`tel:${SITE.phoneRaw}`} aria-label={`Call ${SITE.name}`}>
          <PhoneIcon />
          <span>Call</span>
        </a>
        <a
          className="sb sb-wa"
          href={waLink(`Hi! I want to book a table at ${SITE.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a table on WhatsApp"
        >
          <ChatIcon />
          <span>WhatsApp</span>
        </a>
        <button className="sb sb-book" type="button" onClick={() => setOpen(true)}>
          <CalendarIcon />
          <span>Book Table</span>
        </button>
      </div>
      {open && <BookModal onClose={close} />}
    </>
  );
}

function BookModal({ onClose }) {
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const modal = modalRef.current;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(
        modal?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) || []
      ).filter((el) => !el.disabled);

    const firstField = modal?.querySelector("input, select, textarea");
    (firstField || focusable()[0])?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, [onClose]);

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
      <div
        className="mcard"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-table-title"
      >
        <div className="mhead">
          <div className="mtitle" id="book-table-title">
            Book a Table
          </div>
          <button className="mx" type="button" onClick={onClose} aria-label="Close booking form">
            ✕
          </button>
        </div>
        {sent ? (
          <div>
            <div className="ok-box" role="status">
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
              <button className="btn-ghost" type="button" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <form className="frm" onSubmit={submit} aria-label="Table booking request">
            {err && (
              <div className="err-box" role="alert">
                {err}
              </div>
            )}
            <div className="frm-grid">
              <div>
                <label className="lbl" htmlFor="book-name">
                  Name
                </label>
                <input
                  id="book-name"
                  name="name"
                  autoComplete="name"
                  className="inp"
                  required
                  minLength={2}
                  value={f.name}
                  onChange={set("name")}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="lbl" htmlFor="book-phone">
                  Phone
                </label>
                <input
                  id="book-phone"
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
                <label className="lbl" htmlFor="book-date">
                  Date (optional)
                </label>
                <input
                  id="book-date"
                  name="date"
                  aria-label="Preferred table date"
                  className="inp"
                  type="date"
                  value={f.date}
                  onChange={set("date")}
                />
              </div>
              <div>
                <label className="lbl" htmlFor="book-guests">
                  Guests
                </label>
                <input
                  id="book-guests"
                  name="guests"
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
              <label className="lbl" htmlFor="book-slot">
                Preferred Slot
              </label>
              <select
                id="book-slot"
                name="slot"
                className="inp"
                value={f.slot}
                onChange={set("slot")}
              >
                {SLOTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="book-note">
                Note (optional)
              </label>
              <input
                id="book-note"
                name="note"
                className="inp"
                value={f.note}
                onChange={set("note")}
                placeholder="Birthday cake, window seat…"
              />
            </div>
            <button className="btn" disabled={busy} aria-busy={busy} type="submit">
              {busy ? "Sending…" : "Request Table"}
            </button>
            <p className="hint">
              Prefer WhatsApp?{" "}
              <a
                className="inline-link"
                href={waLink(`Hi! I want to book a table at ${SITE.name}.`)}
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
