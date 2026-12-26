"use client";
import { useState } from "react";

function Veg({ nv }) {
  return (
    <span className={"veg" + (nv ? " nv" : "")} title={nv ? "Non-Veg" : "Veg"}>
      <i />
    </span>
  );
}

export default function MenuClient({ categories, items }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((i) => String(i.category_id) === cat);
  const catName = (id) => categories.find((c) => String(c.id) === String(id))?.name || "";

  return (
    <>
      <div className="chips noprint">
        <button
          className={"chip" + (cat === "All" ? " on" : "")}
          onClick={() => setCat("All")}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={"chip" + (String(c.id) === cat ? " on" : "")}
            onClick={() => setCat(String(c.id))}
          >
            {c.name}
          </button>
        ))}
        <button className="chip" onClick={() => window.print()}>
          🖨 Print / Save PDF
        </button>
      </div>
      <div className="menu-list" key={cat}>
        {shown.map((it) => (
          <div className={"mi" + (Number(it.sold_out) ? " soldout" : "")} key={it.id}>
            <Veg nv={Number(it.is_veg) ? false : true} />
            <div className="mi-main">
              <p className="mi-name">
                {it.name}
                {Number(it.sold_out) ? <span className="soldout-badge">Sold Out</span> : null}
                {Number(it.is_special) ? (
                  <span className="special-chip">★ Chef&rsquo;s Special</span>
                ) : null}
              </p>
              {it.description ? <p className="mi-desc">{it.description}</p> : null}
              <p className="mi-desc" style={{ marginTop: 2 }}>
                {catName(it.category_id)}
              </p>
            </div>
            <div className="mi-price">₹{it.price}</div>
          </div>
        ))}
        {shown.length === 0 && <p className="sub">Menu items coming soon.</p>}
      </div>
    </>
  );
}
