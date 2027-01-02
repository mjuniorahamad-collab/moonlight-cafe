"use client";
import { useMemo, useState } from "react";

function Veg({ nv }) {
  const label = nv ? "Non-veg" : "Veg";
  return (
    <span className={"veg" + (nv ? " nv" : "")} role="img" aria-label={label} title={label}>
      <i />
    </span>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    >
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4.2 4.2" />
    </svg>
  );
}

export default function MenuClient({ categories, items }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const catName = (id) => categories.find((c) => String(c.id) === String(id))?.name || "";
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const shown = useMemo(() => {
    return items.filter((item) => {
      if (cat !== "All" && String(item.category_id) !== cat) return false;
      if (!normalizedQuery) return true;

      const searchable = [
        item.name,
        item.description,
        catName(item.category_id),
        Number(item.is_veg) ? "veg vegetarian" : "non-veg nonveg",
        Number(item.is_special) ? "chef special" : "",
      ];
      return searchable.some((value) =>
        String(value || "").toLocaleLowerCase().includes(normalizedQuery)
      );
    });
  }, [cat, categories, items, normalizedQuery]);

  const resultLabel = `${shown.length} ${shown.length === 1 ? "dish" : "dishes"}${
    cat === "All" ? "" : ` in ${catName(cat)}`
  }`;

  function resetFilters() {
    setCat("All");
    setQuery("");
  }

  return (
    <>
      <div className="menu-controls noprint">
        <div className="menu-search">
          <label className="menu-search-label" htmlFor="menu-dish-search">
            Find a dish
          </label>
          <div className="menu-search-field">
            <SearchIcon />
            <input
              id="menu-dish-search"
              className="menu-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try biryani, paneer or tandoori…"
              autoComplete="off"
            />
            {query && (
              <button
                className="menu-search-clear"
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear menu search"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <p className="menu-result-count" role="status" aria-live="polite">
          {resultLabel}
        </p>
      </div>

      <div className="chips noprint" aria-label="Filter menu by category">
        <button
          type="button"
          className={"chip" + (cat === "All" ? " on" : "")}
          aria-pressed={cat === "All"}
          onClick={() => setCat("All")}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            type="button"
            key={c.id}
            className={"chip" + (String(c.id) === cat ? " on" : "")}
            aria-pressed={String(c.id) === cat}
            onClick={() => setCat(String(c.id))}
          >
            {c.name}
          </button>
        ))}
        <button type="button" className="chip" onClick={() => window.print()}>
          🖨 Print / Save PDF
        </button>
      </div>

      <div className="menu-list" key={cat} aria-label="Menu items">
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
            <div className="mi-price" aria-label={`Price ₹${it.price}`}>
              ₹{it.price}
            </div>
          </div>
        ))}
        {shown.length === 0 && (
          <div className="menu-empty">
            <p className="menu-empty-title">No dishes found</p>
            <p className="sub">
              {normalizedQuery
                ? `Nothing matches “${query.trim()}” in this selection. Try another spelling or reset the filters.`
                : "Menu items coming soon."}
            </p>
            {(normalizedQuery || cat !== "All") && (
              <button className="btn-ghost btn-sm" type="button" onClick={resetFilters}>
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
