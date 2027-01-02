import PublicShell from "../../components/PublicShell";
import PageHero from "../../components/PageHero";
import { ArrowUpRight, ChatIcon, ClockIcon, MapPinIcon, PhoneIcon } from "../../components/Icons";
import { photoManifest } from "../../lib/media";
import { q, dbReady } from "../../lib/db";
import { SITE, waLink } from "../../lib/site";

export const metadata = { title: "Contact & Directions — Ajay Moonlit Resort & Restaurant" };

export default async function ContactPage() {
  await dbReady();
  const rows = await q("SELECT * FROM settings WHERE id = 1");
  const s = rows[0] || {};
  const m = photoManifest();
  const media = (prefix) => {
    const item = m.find((x) => x.file.startsWith(prefix));
    return `/media/${item?.file || "03-day-exterior-front-wide.webp"}`;
  };

  return (
    <PublicShell>
      <PageHero
        eyebrow="Contact & Directions"
        title="Find us on the Kairana–Jhinjhana Link Road"
        description="Look for the glowing bamboo facade — Near Forest Department, Gagan Vihar, Shamli."
        image={media("03-")}
        imageAlt="Ajay Moonlit front at night"
      />
      <section className="section page-content">
        <div className="contact-grid">
          <div className="cc" data-reveal>
            <span className="cc-icon"><PhoneIcon /></span>
            <h3>Call Us</h3>
            <p>Reservations & party enquiries</p>
            <a className="btn btn-sm" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
          </div>
          <div className="cc" data-reveal="2">
            <span className="cc-icon"><ChatIcon /></span>
            <h3>WhatsApp</h3>
            <p>Ask about the menu, dining or event enquiries</p>
            <a className="btn btn-sm" href={waLink("Hi! I have a question about Ajay Moonlit Resort & Restaurant.")} target="_blank" rel="noopener noreferrer">
              Message Us <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="cc" data-reveal="3">
            <span className="cc-icon"><MapPinIcon /></span>
            <h3>Address</h3>
            <p>{SITE.address}<br />Plus Code: {SITE.plusCode}</p>
          </div>
          <div className="cc" data-reveal="4">
            <span className="cc-icon"><ClockIcon /></span>
            <h3>Hours</h3>
            <p>{s.hours_text || "Mon–Sun: 12:00 PM – 12:00 AM"}</p>
          </div>
        </div>

        <div className="cta-band contact-map-band" data-reveal>
          <span className="overline">Google Maps</span>
          <h2 className="h2">Tap once — reach the gate</h2>
          <div className="cta-row">
            <a className="btn" href={SITE.mapsDir} target="_blank" rel="noopener noreferrer">
              Get Directions <ArrowUpRight size={16} />
            </a>
            <a className="btn-ghost" href={SITE.mapsView} target="_blank" rel="noopener noreferrer">
              View on Google Maps <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="hint" style={{ marginTop: 14 }}>
            Landmark: Forest Department office ke paas · Kairana–Jhinjhana Link Road · Shamli 247776
          </p>
        </div>

        <div className="grid2 contact-bottom">
          <div className="card" data-reveal>
            <div className="ph"><img src={media("05-")} alt="Open-air lounge at Ajay Moonlit" loading="lazy" /></div>
            <div className="card-body">
              <span className="card-index">The open-air lounge</span>
              <h3 className="card-title">Room to gather</h3>
              <p className="card-text">Illuminated arches and open-air seating — a warm setting for evening gatherings.</p>
            </div>
          </div>
          <div className="cc contact-instagram" data-reveal="2">
            <span className="cc-icon"><ChatIcon /></span>
            <h3>Follow the evenings</h3>
            <p>Follow for venue updates, event inspiration and photos from Ajay Moonlit.</p>
            <a className="btn btn-sm" href={SITE.ig} target="_blank" rel="noopener noreferrer">
              Instagram — @ajaymoonlit <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
