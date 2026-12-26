import PublicShell from "../../components/PublicShell";
import LeadForm from "../../components/LeadForm";
import { photoManifest } from "../../lib/media";
import { OCCASIONS, waLink } from "../../lib/site";

export const metadata = { title: "Celebrations & Banquets — Ajay Moonlit Resort & Restaurant" };

export default function CelebrationsPage() {
  const m = photoManifest();
  const media = (p) => "/media/" + m.find((x) => x.file.startsWith(p))?.file;
  const strip = ["07-", "08-", "09-", "10-"].map(media);

  return (
    <PublicShell>
      <section className="section">
        <div className="section-head">
          <span className="overline">Celebrations & Banquets</span>
          <h2 className="h2">Big days, beautifully done</h2>
          <p className="sub">
            AC banquet halls, a glowing open lawn and warm lantern-lit dining — everything your
            celebration needs under one roof.
          </p>
        </div>

        <div className="grid2">
          <div className="card" data-reveal>
            <div className="ph">
              <img src={media("06-")} alt="Celebration lawn and rooftop pergola" loading="lazy" />
            </div>
            <div className="card-body">
              <h3 className="card-title">Open Celebration Lawn</h3>
              <p className="card-text">
                A manicured green lawn with golden pergola lighting and fairy lights — perfect for
                mehendi, birthdays and open-air receptions.
              </p>
            </div>
          </div>
          <div className="card" data-reveal="2">
            <div className="ph">
              <img src={media("11-")} alt="Warm wood banquet lounge" loading="lazy" />
            </div>
            <div className="card-body">
              <h3 className="card-title">AC Banquet Lounge</h3>
              <p className="card-text">
                Warm wooden interiors, tufted lounge seating and a ceiling of soft lights — sangeet,
                ring ceremony and private parties, fully air-conditioned.
              </p>
            </div>
          </div>
        </div>

        <div className="strip" style={{ marginTop: 16 }}>
          {strip.map((src, i) => (
            <div className="card" key={src} data-reveal={String(i + 1)}>
              <div className="ph">
                <img src={src} alt="Ajay Moonlit venue" loading="lazy" />
              </div>
            </div>
          ))}
        </div>

        <div className="occ-row" style={{ marginTop: 22 }} data-reveal>
          {OCCASIONS.map((o) => (
            <span key={o}>{o}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="grid2">
          <div className="acard" data-reveal>
            <span className="overline">Enquiry</span>
            <h2 className="h2" style={{ fontSize: 24 }}>
              Tell us about your day
            </h2>
            <p className="sub" style={{ marginBottom: 16 }}>
              Share the date, occasion and guest count — our team will call you with a tailored
              plan.
            </p>
            <LeadForm />
          </div>
          <div className="acard" data-reveal="2">
            <span className="overline">Good to know</span>
            <h2 className="h2" style={{ fontSize: 24 }}>
              What we offer
            </h2>
            <p className="card-text" style={{ lineHeight: 2, margin: 0 }}>
              ✔ AC & Non-AC banquet halls<br />
              ✔ Open-air celebration lawn<br />
              ✔ Stage & lighting setup<br />
              ✔ Customised decor on request<br />
              ✔ Veg & non-veg catering packages<br />
              ✔ Ample parking & easy highway access
            </p>
            <div className="btnrow">
              <a
                className="btn"
                href={waLink(
                  "Hi! I want to plan an event at Ajay Moonlit Resort & Restaurant."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp for Packages
              </a>
            </div>
            <p className="hint" style={{ marginTop: 10 }}>
              Catering scope, decor themes & live music are confirmed directly with the management.
            </p>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
