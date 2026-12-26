"use client";
import { useEffect, useMemo, useState } from "react";

export default function GalleryClient({ items }) {
  const tags = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.tag).filter(Boolean)))],
    [items]
  );
  const [tag, setTag] = useState("All");
  const [idx, setIdx] = useState(-1);

  const shown = tag === "All" ? items : items.filter((i) => i.tag === tag);

  function step(d) {
    setIdx((v) => (v + d + shown.length) % shown.length);
  }
  function close() {
    setIdx(-1);
  }

  useEffect(() => {
    function onKey(e) {
      if (idx < 0) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const cur = idx >= 0 ? shown[idx] : null;

  return (
    <>
      <div className="chips noprint">
        {tags.map((t) => (
          <button
            key={t}
            className={"chip" + (t === tag ? " on" : "")}
            onClick={() => setTag(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="gal-grid" key={tag}>
        {shown.map((it, i) => (
          <button
            className="gal-item"
            key={it.id}
            onClick={() => setIdx(i)}
            aria-label={it.title || "photo"}
          >
            <img src={it.url} alt={it.title || "Ajay Moonlit"} loading="lazy" />
          </button>
        ))}
      </div>
      <div
        className={"lb" + (cur ? " open" : "")}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {cur && (
          <>
            <img src={cur.url} alt={cur.title || ""} />
            <div className="lb-cap">{cur.title}</div>
            <button className="lb-btn" onClick={close} aria-label="Close">
              ✕
            </button>
            <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous">
              ‹
            </button>
            <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next">
              ›
            </button>
          </>
        )}
      </div>
    </>
  );
}
