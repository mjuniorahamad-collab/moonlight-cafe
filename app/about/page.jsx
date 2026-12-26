import PublicShell from "../../components/PublicShell";
import { photoManifest } from "../../lib/media";

export const metadata = { title: "About — Ajay Moonlit Resort & Restaurant" };

export default function AboutPage() {
  const m = photoManifest();
  const media = (p) => "/media/" + m.find((x) => x.file.startsWith(p))?.file;

  return (
    <PublicShell>
      <section className="section">
        <div className="section-head" data-reveal>
          <span className="overline">Our Story</span>
          <h2 className="h2">A moonlit landmark on the Shamli road</h2>
          <p className="sub">
            Ajay Moonlit Resort & Restaurant is Shamli&rsquo;s newest destination for dining and
            celebrations — a bamboo-clad facade that glows gold after sunset, halls lit with
            lanterns, and a lawn that turns every function into a festival.
          </p>
        </div>

        <div className="grid2">
          <div className="card" data-reveal>
            <div className="ph">
              <img src={media("03-")} alt="Day front elevation" loading="lazy" />
            </div>
            <div className="card-body">
              <h3 className="card-title">Easy to spot, easy to reach</h3>
              <p className="card-text">
                Right on Kairana–Jhinjhana Link Road, Near Forest Department, Gagan Vihar — with
                parking right at the front.
              </p>
            </div>
          </div>
          <div className="card" data-reveal="2">
            <div className="ph">
              <img src={media("04-")} alt="Bamboo and olive facade" loading="lazy" />
            </div>
            <div className="card-body">
              <h3 className="card-title">Designed to glow</h3>
              <p className="card-text">
                Bamboo cladding, olive pillars and warm fairy lights — a look you won&rsquo;t find
                anywhere else on this road.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid3">
          {[
            [
              "🌙",
              "Moonlit Evenings",
              "The whole venue lights up at night — the facade, the lawn and the halls all glow warm gold.",
            ],
            [
              "🏮",
              "Lantern-Lit Halls",
              "Colourful hanging lanterns and tufted lounge seating make every meal feel like an occasion.",
            ],
            [
              "family",
              "Family First",
              "From a quiet dinner for four to a sangeet for three hundred — the team plans it with you.",
            ],
          ].map(([ico, t, d], i) => (
            <div className="acard" key={t} data-reveal={String(i + 1)}>
              <div style={{ fontSize: 26, marginBottom: 6 }}>
                {ico === "family" ? "👨‍👩‍👧‍👦" : ico}
              </div>
              <h3 className="card-title">{t}</h3>
              <p className="card-text">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
