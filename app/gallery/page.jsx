import PublicShell from "../../components/PublicShell";
import GalleryClient from "../../components/GalleryClient";
import { q, dbReady } from "../../lib/db";

export const metadata = { title: "Gallery — Ajay Moonlit Resort & Restaurant" };

export default async function GalleryPage() {
  await dbReady();
  const items = (
    await q("SELECT id, url, title, tag FROM gallery_items ORDER BY sort_order, id")
  ).map((r) => ({ ...r }));
  return (
    <PublicShell>
      <section className="section">
        <div className="section-head">
          <span className="overline">Gallery</span>
          <h2 className="h2">Evenings that glow</h2>
          <p className="sub">
            The bamboo facade, lantern halls and celebration lawn — as they look in real life.
          </p>
        </div>
        <GalleryClient items={items} />
      </section>
    </PublicShell>
  );
}
