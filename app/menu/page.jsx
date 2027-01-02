import PublicShell from "../../components/PublicShell";
import PageHero from "../../components/PageHero";
import MenuClient from "../../components/MenuClient";
import { photoManifest } from "../../lib/media";
import { q, dbReady } from "../../lib/db";

export const metadata = { title: "Menu — Ajay Moonlit Resort & Restaurant" };

export default async function MenuPage() {
  await dbReady();
  const m = photoManifest();
  const media = (prefix) => {
    const item = m.find((x) => x.file.startsWith(prefix));
    return `/media/${item?.file || "03-day-exterior-front-wide.webp"}`;
  };
  const categories = (
    await q("SELECT id, name, sort_order FROM categories ORDER BY sort_order, id")
  ).map((r) => ({ ...r }));
  const items = (
    await q(
      "SELECT id, category_id, name, description, price, is_veg, is_special, sold_out FROM menu_items WHERE active = 1 ORDER BY sort_order, id"
    )
  ).map((r) => ({ ...r }));

  return (
    <PublicShell>
      <PageHero
        eyebrow="Our Menu"
        title="Dine under the lanterns"
        description="Veg and non-veg favourites, tandoor to biryani — preview dishes and prices."
        image={media("10-")}
        imageAlt="Dining lounge at Ajay Moonlit"
      />
      <section className="section page-content">
        <div className="sample-banner">
          <span className="sample-tag">Preview</span>
          <span>Sample Menu — Preview Prices. Dishes & prices will be finalised with the restaurant.</span>
        </div>
        <MenuClient categories={categories} items={items} />
      </section>
    </PublicShell>
  );
}
