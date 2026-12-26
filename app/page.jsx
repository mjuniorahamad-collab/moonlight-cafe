import Link from "next/link";
import PublicShell from "../components/PublicShell";
import OpenBookBtn from "../components/OpenBookBtn";
import { photoManifest } from "../lib/media";
import { q, dbReady } from "../lib/db";
import { SITE, OCCASIONS } from "../lib/site";

export default async function Home() {
  await dbReady();
  const sRows = await q("SELECT * FROM settings WHERE id = 1");
  const s = sRows[0] || {};
  const notice = s.notice_visible && s.notice_text ? s.notice_text : null;

  let teaser = await q(
    "SELECT name, price, is_veg FROM menu_items WHERE active = 1 AND is_special = 1 ORDER BY sort_order LIMIT 4"
  );
  if (!teaser.length) {
    teaser = await q(
      "SELECT name, price, is_veg FROM menu_items WHERE active = 1 ORDER BY sort_order LIMIT 4"
    );
  }

  const m = photoManifest();
  const media = (p) => "/media/" + m.find((x) => x.file.startsWith(p))?.file;
  const strip = ["02-", "07-", "08-", "10-"].map(media);

  return (
    <PublicShell>
      {notice && (
        <div className="notice-pill noprint">
          📣&nbsp;<b>{notice}</b>
        </div>
      )}

      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${media("01-")})` }} />
        <div className="fairies" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 5.6).toFixed(1)}%`,
                top: `${8 + ((i * 37) % 46)}%`,
                animationDelay: `${((i * 0.37) % 2.6).toFixed(2)}s`,
              }}
            />
          ))}
        </div>
        <div className="halo" aria-hidden="true" />
        <div className="hero-inner">
          <span className="hero-kicker">Shamli • Uttar Pradesh</span>
          <h1>Ajay Moonlit Resort & Restaurant</h1>
          <p className="hero-tag">Dining • Banquets & Celebrations</p>
          <div className="hero-cta">
            <OpenBookBtn className="btn">Book a Table</OpenBookBtn>
            <Link className="btn-ghost" href="/menu">
              Explore Menu
            </Link>
          </div>
          <p className="hero-note">
            Open {s.hours_text || "Mon–Sun: 12:00 PM – 12:00 AM"} · Near Forest Department,
            Kairana–Jhinjhana Link Road
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-head" data-reveal>
          <span className="overline">Welcome</span>
          <h2 className="h2">Shamli&rsquo;s newest celebration destination</h2>
          <p className="sub">
            A glowing bamboo facade, warm lantern-lit halls and a manicured celebration lawn —
            made for family dinners and big days alike.
          </p>
        </div>
        <div className="grid3">
          {[
            [
              "09-",
              "Restaurant Dining",
              "Orange lounge seating under a canopy of glowing lanterns — everyday meals that feel like occasions.",
            ],
            [
              "11-",
              "AC Banquet Halls",
              "Warm-wood interiors with tufted lounge seating — AC comfort for sangeets, birthdays and receptions.",
            ],
            [
              "06-",
              "Celebration Lawn",
              "A manicured open lawn under golden pergola lights — mehendi, birthdays and open-air parties.",
            ],
          ].map(([p, t, d], i) => (
            <div className="card" key={p} data-reveal={String(i + 1)}>
              <div className="ph">
                <img src={media(p)} alt={t} loading="lazy" />
              </div>
              <div className="card-body">
                <h3 className="card-title">{t}</h3>
                <p className="card-text">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="strip">
          {strip.map((src, i) => (
            <div className="card" key={src} data-reveal={String(i + 1)}>
              <div className="ph">
                <img src={src} alt="Ajay Moonlit" loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head" data-reveal>
          <span className="overline">From the Kitchen</span>
          <h2 className="h2">Chef&rsquo;s picks this week</h2>
          <p className="sub">
            Preview prices — the full menu will be finalised with the restaurant.
          </p>
        </div>
        <div className="grid2" data-reveal>
          {teaser.map((t) => (
            <div className="mi" key={t.name}>
              <span className={"veg" + (Number(t.is_veg) ? "" : " nv")}>
                <i />
              </span>
              <div className="mi-main">
                <p className="mi-name">{t.name}</p>
                <p className="mi-desc">Chef&rsquo;s Special</p>
              </div>
              <div className="mi-price">₹{t.price}</div>
            </div>
          ))}
        </div>
        <div className="btnrow" style={{ marginTop: 16 }}>
          <Link className="btn-ghost" href="/menu">
            See Full Menu →
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="cta-band" data-reveal>
          <span className="overline">Plan Your Day</span>
          <h2 className="h2">Birthdays, Sangeet, Anniversaries — we set the stage</h2>
          <div className="occ-row" style={{ justifyContent: "center", marginTop: 10 }}>
            {OCCASIONS.map((o) => (
              <span key={o}>{o}</span>
            ))}
          </div>
          <div className="cta-row">
            <OpenBookBtn className="btn">Book a Table</OpenBookBtn>
            <Link className="btn-ghost" href="/celebrations">
              Plan an Event
            </Link>
            <a className="btn-ghost" href={SITE.mapsDir} target="_blank" rel="noopener noreferrer">
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
