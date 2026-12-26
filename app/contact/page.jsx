import PublicShell from "../../components/PublicShell";
import { photoManifest } from "../../lib/media";
import { q, dbReady } from "../../lib/db";
import { SITE, waLink } from "../../lib/site";

export const metadata = { title: "Contact & Directions — Ajay Moonlit Resort & Restaurant" };

export default async function ContactPage() {
  await dbReady();
  const rows = await q("SELECT * FROM settings WHERE id = 1");
  const s = rows[0] || {};
  const m = photoManifest();
  const gate = "/media/" + m.find((x) => x.file.startsWith("05-"))?.file;

  return (
    <PublicShell>
      <section className="section">
        <div className="section-head">
          <span className="overline">Contact & Directions</span>
          <h2 className="h2">Find us on the Kairana–Jhinjhana Link Road</h2>
          <p className="sub">
            Look for the glowing bamboo facade — Near Forest Department, Gagan Vihar, Shamli.
          </p>
        </div>

        <div className="contact-grid">
          <div className="cc" data-reveal>
            <h3>📞 Call Us</h3>
            <p>Reservations & party enquiries</p>
            <a className="btn btn-sm" href={`tel:${SITE.phoneRaw}`}>
              {SITE.phone}
            </a>
          </div>
          <div className="cc" data-reveal="2">
            <h3>💬 WhatsApp</h3>
            <p>Fastest response for menus & packages</p>
            <a
              className="btn btn-sm"
              href={waLink("Hi! I have a question about Ajay Moonlit Resort & Restaurant.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message Us
            </a>
          </div>
          <div className="cc" data-reveal="3">
            <h3>📍 Address</h3>
            <p>
              {SITE.address}
              <br />
              Plus Code: {SITE.plusCode}
            </p>
          </div>
          <div className="cc" data-reveal="4">
            <h3>🕐 Hours</h3>
            <p>{s.hours_text || "Mon–Sun: 12:00 PM – 12:00 AM"}</p>
          </div>
        </div>

        <div className="cta-band" style={{ marginTop: 20 }} data-reveal>
          <span className="overline">Google Maps</span>
          <h2 className="h2">Tap once — reach the gate</h2>
          <div className="cta-row">
            <a className="btn" href={SITE.mapsDir} target="_blank" rel="noopener noreferrer">
              Get Directions ↗
            </a>
            <a className="btn-ghost" href={SITE.mapsView} target="_blank" rel="noopener noreferrer">
              View on Google Maps ↗
            </a>
          </div>
          <p className="hint" style={{ marginTop: 12 }}>
            Landmark: Forest Department office ke paas · Kairana–Jhinjhana Link Road · Shamli
            247776
          </p>
        </div>

        <div className="grid2" style={{ marginTop: 20 }}>
          <div className="card" data-reveal>
            <div className="ph">
              <img src={gate} alt="Main gate at night" loading="lazy" />
            </div>
            <div className="card-body">
              <h3 className="card-title">The main gate at night</h3>
              <p className="card-text">
                Spot the fairy-lit bamboo entrance — parking is right inside.
              </p>
            </div>
          </div>
          <div className="cc" data-reveal="2" style={{ display: "grid", alignContent: "start" }}>
            <h3>Follow the evenings</h3>
            <p>
              Event setups, festival menus and glow-hours photos go up on our Instagram first.
            </p>
            <a
              className="btn btn-sm"
              href={SITE.ig}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: "fit-content" }}
            >
              Instagram — @ajaymoonlit ↗
            </a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
