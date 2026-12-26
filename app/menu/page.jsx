import PublicShell from "../../components/PublicShell";
import MenuClient from "../../components/MenuClient";
import { q, dbReady } from "../../lib/db";

export const metadata = { title: "Menu — Ajay Moonlit Resort & Restaurant" };

export default async function MenuPage() {
  await dbReady();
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
      <section className="section">
        <div className="section-head">
          <span className="overline">Our Menu</span>
          <h2 className="h2">Dine under the lanterns</h2>
          <p className="sub">
            Veg and non-veg favourites, tandoor to biryani — served 12 PM till midnight.
          </p>
        </div>
        <div className="sample-banner">
          🧪&nbsp;Sample Menu — Preview Prices. Dishes & prices will be finalised with the
          restaurant.
        </div>
        <MenuClient categories={categories} items={items} />
      </section>
    </PublicShell>
  );
}
