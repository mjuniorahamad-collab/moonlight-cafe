import PublicShell from "../../components/PublicShell";
import PageHero from "../../components/PageHero";
import LeadForm from "../../components/LeadForm";
import { ArrowUpRight } from "../../components/Icons";
import { photoManifest } from "../../lib/media";
import { OCCASIONS, waLink } from "../../lib/site";

export const metadata = { title: "Celebrations & Banquets — Ajay Moonlit Resort & Restaurant" };

export default function CelebrationsPage() {
  const m = photoManifest();
  const media = (prefix) => {
    const item = m.find((x) => x.file.startsWith(prefix));
    return `/media/${item?.file || "03-day-exterior-front-wide.webp"}`;
  };
  const strip = ["07-", "08-", "10-", "05-"];

  return (
    <PublicShell>
      <PageHero
        eyebrow="Celebrations & Banquets"
        title="Big days, beautifully done"
        description="Dining halls, open-air spaces and warm lantern-lit settings for your next celebration."
        image={media("07-")}
        imageAlt="Illuminated outdoor courtyard at Ajay Moonlit"
      />

      <section className="section page-content">
        <div className="grid2 celebration-cards">
          <div className="card" data-reveal>
            <div className="ph">
              <img src={media("11-")} alt="Air-conditioned dining lounge at Ajay Moonlit" loading="eager" />
            </div>
            <div className="card-body">
              <span className="card-index">01 / Banquet lounge</span>
              <h3 className="card-title">AC Banquet Lounge</h3>
              <p className="card-text">
                Air-conditioned dining with tufted seating and warm bamboo ceiling lights — sangeet,
                ring ceremony and private parties.
              </p>
            </div>
          </div>
          <div className="card" data-reveal="2">
            <div className="ph">
              <img src={media("09-")} alt="Lantern-lit dining hall" loading="eager" />
            </div>
            <div className="card-body">
              <span className="card-index">02 / Dining</span>
              <h3 className="card-title">Lantern-Lit Dining</h3>
              <p className="card-text">
                Colourful hanging lanterns and tufted lounge seating — a warm setting for dinner,
                celebrations and receptions.
              </p>
            </div>
          </div>
        </div>

        <div className="strip celebration-strip" style={{ marginTop: 20 }}>
          {strip.map((prefix, i) => (
            <div className="card" key={prefix} data-reveal={String(i + 1)}>
              <div className="ph">
                <img src={media(prefix)} alt="Ajay Moonlit celebration venue" loading="lazy" />
              </div>
              <span className="strip-number" aria-hidden="true">0{i + 1}</span>
            </div>
          ))}
        </div>

        <div className="occ-row" style={{ marginTop: 26 }} data-reveal>
          {OCCASIONS.map((o) => (
            <span key={o}>{o}</span>
          ))}
        </div>
      </section>

      <section className="section page-content enquiry-section">
        <div className="grid2">
          <div className="acard" data-reveal>
            <span className="overline">Enquiry</span>
            <h2 className="h2" style={{ fontSize: 28 }}>Tell us about your day</h2>
            <p className="sub" style={{ marginBottom: 16 }}>
              Share the date, occasion and guest count — our team will call you with a tailored plan.
            </p>
            <LeadForm />
          </div>
          <div className="acard" data-reveal="2">
            <span className="overline">Good to know</span>
            <h2 className="h2" style={{ fontSize: 28 }}>Plan your celebration</h2>
            <div className="feature-list">
              <span>Dining & banquet lounge spaces</span>
              <span>Open-air celebration lawn</span>
              <span>Lantern-lit dining settings</span>
              <span>Event date and guest-count planning</span>
              <span>Veg & non-veg menu enquiries</span>
              <span>Custom setup discussion with management</span>
            </div>
            <div className="btnrow">
              <a
                className="btn"
                href={waLink("Hi! I want to plan an event at Ajay Moonlit Resort & Restaurant.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp for an Enquiry <ArrowUpRight size={16} />
              </a>
            </div>
            <p className="hint" style={{ marginTop: 14 }}>
              Catering scope, decor themes & event timings are confirmed directly with the management.
            </p>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
