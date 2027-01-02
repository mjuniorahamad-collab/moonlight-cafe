"use client";
import { useEffect, useMemo, useRef, useState } from "react";

export default function GalleryClient({ items }) {
  const tags = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.tag).filter(Boolean)))],
    [items]
  );
  const [tag, setTag] = useState("All");
  const [idx, setIdx] = useState(-1);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  const shown = tag === "All" ? items : items.filter((i) => i.tag === tag);
  const open = idx >= 0 && idx < shown.length;
  const cur = open ? shown[idx] : null;

  function step(d) {
    if (!shown.length) return;
    setIdx((current) => {
      const start = current < 0 ? 0 : current;
      return (start + d + shown.length) % shown.length;
    });
  }

  function close() {
    setIdx(-1);
  }

  useEffect(() => {
    if (!open) return;
    const previous = triggerRef.current || document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key !== "Tab") return;
      const controls = Array.from(document.querySelectorAll(".lb button")).filter(
        (el) => !el.disabled
      );
      if (!controls.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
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
  }, [open, shown.length]);

  return (
    <>
      <div className="chips noprint" aria-label="Filter gallery photos">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className={"chip" + (t === tag ? " on" : "")}
            aria-pressed={t === tag}
            onClick={() => {
              setTag(t);
              setIdx(-1);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="gal-grid" key={tag}>
        {shown.map((it, i) => (
          <button
            type="button"
            className="gal-item"
            key={it.id}
            aria-label={it.title || "View Ajay Moonlit photo"}
            aria-haspopup="dialog"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setIdx(i);
            }}
          >
            <img src={it.url} alt={it.title || "Ajay Moonlit"} loading="lazy" decoding="async" />
            <span className="gal-shade" aria-hidden="true" />
            <span className="gal-caption">{it.title || "Ajay Moonlit"}</span>
            <span className="gal-plus" aria-hidden="true">
              +
            </span>
          </button>
        ))}
      </div>
      <div
        className={"lb" + (cur ? " open" : "")}
        role={cur ? "dialog" : undefined}
        aria-modal={cur ? "true" : undefined}
        aria-label={cur ? `${cur.title || "Ajay Moonlit"} photo viewer` : undefined}
        aria-hidden={!cur}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {cur && (
          <>
            <img src={cur.url} alt={cur.title || "Ajay Moonlit"} decoding="async" />
            <div className="lb-cap" aria-live="polite">
              {cur.title}
            </div>
            <button ref={closeRef} className="lb-btn" type="button" onClick={close} aria-label="Close photo viewer">
              ✕
            </button>
            <button
              className="lb-nav lb-prev"
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              disabled={shown.length < 2}
            >
              ‹
            </button>
            <button
              className="lb-nav lb-next"
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              disabled={shown.length < 2}
            >
              ›
            </button>
          </>
        )}
      </div>
    </>
  );
}
