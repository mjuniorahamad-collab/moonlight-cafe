import Link from "next/link";
import BrandMark from "./BrandMark";
import { q, dbReady } from "../lib/db";
import { SITE } from "../lib/site";

export default async function SiteFooter() {
  await dbReady();
  const rows = await q("SELECT * FROM settings WHERE id = 1");
  const s = rows[0] || {};
  return (
    <footer className="footer noprint">
      <div className="f-grid">
        <div className="f-col f-brand-col">
          <div className="f-brand-row">
            <BrandMark />
            <p className="f-brand">
              Ajay <b>Moonlit</b>
            </p>
          </div>
          <p className="f-brand-sub">Resort & Restaurant</p>
          <p>{SITE.tagline}</p>
          <p style={{ marginTop: 10 }}>
            <a className="f-link" href={SITE.ig} target="_blank" rel="noopener noreferrer">
              Instagram — @ajaymoonlit ↗
            </a>
          </p>
        </div>
        <div className="f-col">
          <h4>Contact</h4>
          <p>
            <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
          </p>
          <p>{SITE.address}</p>
          <p>Plus Code: {SITE.plusCode}</p>
        </div>
        <div className="f-col">
          <h4>Hours</h4>
          <p>{s.hours_text || "Mon–Sun: 12:00 PM – 12:00 AM"}</p>
          <h4 style={{ marginTop: 18 }}>Quick Links</h4>
          <Link className="f-link" href="/menu">Menu</Link>
          <Link className="f-link" href="/celebrations">Celebrations & Banquets</Link>
          <Link className="f-link" href="/contact">Contact & Directions</Link>
        </div>
      </div>
      <div className="f-bottom">
        <span>© {new Date().getFullYear()} Ajay Moonlit Resort & Restaurant</span>
        <span>Shamli, Uttar Pradesh</span>
      </div>
    </footer>
  );
}
