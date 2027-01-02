import PublicShell from "../../components/PublicShell";
import PageHero from "../../components/PageHero";
import { photoManifest } from "../../lib/media";

export const metadata = { title: "About — Ajay Moonlit Resort & Restaurant" };

export default function AboutPage() {
  const m = photoManifest();
  const media = (prefix) => {
    const item = m.find((x) => x.file.startsWith(prefix));
    return `/media/${item?.file || "03-day-exterior-front-wide.webp"}`;
  };
  const values = [
    ["01", "Thoughtful Evenings", "Warm lighting, lounge seating and open-air spaces create a relaxed setting for dinner or gatherings."],
    ["02", "Lantern-Lit Dining", "Colourful hanging lanterns and tufted seating give the dining spaces a distinctive character."],
    ["03", "Plan Together", "Share your occasion, date and guest count — our team will confirm the available setup with you."],
  ];

  return (
    <PublicShell>
      <PageHero
        eyebrow="Our Story"
        title="A moonlit landmark on the Shamli road"
        description="Ajay Moonlit Resort & Restaurant is a destination for dining and celebrations — a bamboo-clad facade that glows gold after sunset, halls lit with lanterns, and a lawn that turns every function into a festival."
        image={media("03-")}
        imageAlt="Ajay Moonlit front at night"
      />
      <section className="section page-content">
        <div className="grid2 about-grid">
          <div className="card" data-reveal>
            <div className="ph"><img src={media("07-")} alt="Palm-lined illuminated courtyard at Ajay Moonlit" loading="lazy" /></div>
            <div className="card-body">
              <span className="card-index">01 / Courtyard</span>
              <h3 className="card-title">Courtyard evenings</h3>
              <p className="card-text">Palms, string lights and open-air seating — a warm setting for gatherings.</p>
            </div>
          </div>
          <div className="card" data-reveal="2">
            <div className="ph"><img src={media("05-")} alt="Open-air seating at Ajay Moonlit" loading="lazy" /></div>
            <div className="card-body">
              <span className="card-index">02 / Open-air dining</span>
              <h3 className="card-title">Room to gather</h3>
              <p className="card-text">String lights and open-air seating for family dinners and celebrations.</p>
            </div>
          </div>
        </div>
        <div className="grid3 about-values">
          {values.map(([number, title, text], i) => (
            <div className="acard about-value" key={number} data-reveal={String(i + 1)}>
              <span className="about-number">{number}</span>
              <h3 className="card-title">{title}</h3>
              <p className="card-text">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
