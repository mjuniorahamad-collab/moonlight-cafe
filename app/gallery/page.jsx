import PublicShell from "../../components/PublicShell";
import PageHero from "../../components/PageHero";
import GalleryClient from "../../components/GalleryClient";
import { photoManifest } from "../../lib/media";
import { q, dbReady } from "../../lib/db";

export const metadata = { title: "Gallery — Ajay Moonlit Resort & Restaurant" };

export default async function GalleryPage() {
  await dbReady();
  const m = photoManifest();
  const media = (prefix) => {
    const item = m.find((x) => x.file.startsWith(prefix));
    return `/media/${item?.file || "03-day-exterior-front-wide.webp"}`;
  };
  const items = (
    await q("SELECT id, url, title, tag FROM gallery_items ORDER BY sort_order, id")
  ).map((r) => ({ ...r }));

  return (
    <PublicShell>
      <PageHero
        eyebrow="Gallery"
        title="Evenings that glow"
        description="The bamboo facade, lantern halls and illuminated open-air spaces — as they look in real life."
        image={media("03-")}
        imageAlt="Illuminated front exterior at Ajay Moonlit"
      />
      <section className="section page-content">
        <GalleryClient items={items} />
      </section>
    </PublicShell>
  );
}
