import Link from "next/link";
import PublicShell from "../components/PublicShell";
import OpenBookBtn from "../components/OpenBookBtn";
import BrandMark from "../components/BrandMark";
import { ArrowUpRight, ClockIcon, MapPinIcon } from "../components/Icons";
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
  const media = (prefix) => {
    const item = m.find((x) => x.file.startsWith(prefix));
    return `/media/${item?.file || "03-day-exterior-front-wide.webp"}`;
  };
  const strip = ["03-", "07-", "08-"];
  const features = [
    {
      prefix: "09-",
      title: "Restaurant Dining",
      text: "Orange lounge seating under a canopy of glowing lanterns — everyday meals that feel like occasions.",
      href: "/menu",
      label: "Dining",
    },
    {
      prefix: "11-",
      title: "AC Banquet Halls",
      text: "Air-conditioned dining with tufted seating — a comfortable setting for sangeets, birthdays and receptions.",
      href: "/celebrations",
      label: "Banquets",
    },
    {
      prefix: "05-",
      title: "Open-Air Lounge",
      text: "Illuminated arches and open-air seating — a warm setting for evening gatherings.",
      href: "/celebrations",
      label: "Celebrations",
    },
  ];

  return (
    <PublicShell>
      {notice && (
        <div className="notice-pill noprint">
          <span className="notice-dot" aria-hidden="true" />
          <b>{notice}</b>
        </div>
      )}

      <section className="hero hero-photo">
        <img
          className="hero-bg"
          src={media("10-")}
          alt="Warm lantern-lit dining lounge at Ajay Moonlit"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-grid">
          <div className="hero-inner">
            <span className="hero-kicker">
              <i aria-hidden="true" /> Shamli • Uttar Pradesh
            </span>
            <h1>
              <span>Ajay Moonlit</span>
              <span className="hero-title-sub">Resort & Restaurant</span>
            </h1>
            <p className="hero-tag">
              Dining <span>/</span> Banquets <span>/</span> Celebrations
            </p>
            <p className="hero-lede">
              Warm lanterns, elegant halls and a celebration lawn — made for memorable evenings.
            </p>
            <div className="hero-cta">
              <OpenBookBtn className="btn">Book a Table</OpenBookBtn>
              <Link className="btn-ghost" href="/menu">
                Explore Menu <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-meta">
              <div className="hero-meta-item">
                <ClockIcon size={17} />
                <span>
                  <small>Hours</small>
                  {s.hours_text || "Mon–Sun: 12:00 PM – 12:00 AM"}
                </span>
              </div>
              <div className="hero-meta-item">
                <MapPinIcon size={17} />
                <span>
                  <small>Find us</small>
                  Near Forest Department, Kairana–Jhinjhana Link Road
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span /> Scroll to explore
        </div>
      </section>

      <section className="section experience-section">
        <div className="section-head section-head-split" data-reveal>
          <div>
            <span className="overline">The Moonlit experience</span>
            <h2 className="h2">Every detail, set for an occasion.</h2>
          </div>
          <p className="sub">
            A glowing bamboo facade, warm lantern-lit halls and an open celebration lawn — made
            for family dinners and big days alike.
          </p>
        </div>
        <div className="feature-layout">
          <Link className="card card-link feature-main" href={features[0].href} data-reveal="1">
            <div className="ph">
              <img src={media(features[0].prefix)} alt={features[0].title} loading="lazy" />
            </div>
            <div className="card-body">
              <span className="card-index">01 / {features[0].label}</span>
              <h3 className="card-title">{features[0].title}</h3>
              <p className="card-text">{features[0].text}</p>
              <span className="card-arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </div>
          </Link>
          <div className="feature-side">
            {features.slice(1).map((feature, i) => (
              <Link
                className="card card-link feature-small"
                href={feature.href}
                key={feature.prefix}
                data-reveal={String(i + 2)}
              >
                <div className="ph">
                  <img src={media(feature.prefix)} alt={feature.title} loading="lazy" />
                </div>
                <div className="card-body">
                  <span className="card-index">0{i + 2} / {feature.label}</span>
                  <h3 className="card-title">{feature.title}</h3>
                  <p className="card-text">{feature.text}</p>
                  <span className="card-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-strip-section">
        <div className="section-head section-head-split" data-reveal>
          <div>
            <span className="overline">Evenings in frames</span>
            <h2 className="h2">A glimpse after sunset.</h2>
          </div>
          <Link className="text-link" href="/gallery">
            View gallery <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="strip home-strip">
          {strip.map((prefix, i) => (
            <Link
              className="card card-link strip-card"
              href="/gallery"
              key={prefix}
              data-reveal={String(i + 1)}
              aria-label="View Ajay Moonlit gallery"
            >
              <div className="ph">
                <img src={media(prefix)} alt="Ajay Moonlit venue" loading="lazy" />
              </div>
              <span className="strip-number" aria-hidden="true">0{i + 1}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section menu-feature-section">
        <div className="section-head section-head-split" data-reveal>
          <div>
            <span className="overline">From the kitchen</span>
            <h2 className="h2">Chef’s picks, preview prices.</h2>
          </div>
          <Link className="text-link" href="/menu">
            Explore full menu <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="menu-feature">
          <div className="menu-feature-note" data-reveal="1">
            <span className="sample-tag">Preview selection</span>
            <p>Preview prices — the full menu will be finalised with the restaurant.</p>
          </div>
          <div className="grid2 menu-feature-list" data-reveal="2">
            {teaser.map((t) => (
              <Link className="mi mi-link" href="/menu" key={t.name} aria-label={`View ${t.name} on the menu`}>
                <span className={"veg" + (Number(t.is_veg) ? "" : " nv")}>
                  <i />
                </span>
                <div className="mi-main">
                  <p className="mi-name">{t.name}</p>
                  <p className="mi-desc">Chef&rsquo;s Special</p>
                </div>
                <div className="mi-price">₹{t.price}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cta-band" data-reveal>
          <div className="cta-watermark" aria-hidden="true">
            <BrandMark />
          </div>
          <span className="overline">Plan your day</span>
          <h2 className="h2">Birthdays, Sangeet, Anniversaries — we set the stage</h2>
          <div className="occ-row" style={{ justifyContent: "center", marginTop: 10 }}>
            {OCCASIONS.map((o) => (
              <span key={o}>{o}</span>
            ))}
          </div>
          <div className="cta-row">
            <OpenBookBtn className="btn">Book a Table</OpenBookBtn>
            <Link className="btn-ghost" href="/celebrations">
              Plan an Event <ArrowUpRight size={16} />
            </Link>
            <a className="btn-ghost" href={SITE.mapsDir} target="_blank" rel="noopener noreferrer">
              Get Directions <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
