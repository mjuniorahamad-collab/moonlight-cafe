import { NextResponse } from "next/server";
import { getAdmin } from "../../../lib/auth";
import { q, run, dbReady } from "../../../lib/db";

const FIELDS = [
  "name",
  "price",
  "description",
  "category_id",
  "is_veg",
  "is_special",
  "sold_out",
  "active",
  "sort_order",
];
const NUMERIC = ["price", "category_id", "is_veg", "is_special", "sold_out", "active", "sort_order"];

export async function GET(req) {
  await dbReady();
  const url = new URL(req.url);
  const a = await getAdmin();
  const adminView = !!a && url.searchParams.get("admin") === "1";
  const categories = await q("SELECT id, name, sort_order FROM categories ORDER BY sort_order, id");
  const items = adminView
    ? await q("SELECT * FROM menu_items ORDER BY sort_order, id")
    : await q(
        "SELECT id, category_id, name, description, price, is_veg, is_special, sold_out FROM menu_items WHERE active = 1 ORDER BY sort_order, id"
      );
  return NextResponse.json({ categories, items });
}

export async function POST(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  if (!b.name) return NextResponse.json({ ok: false, error: "Name required" }, { status: 400 });
  const maxRow = await q("SELECT COALESCE(MAX(sort_order), 0) AS m FROM menu_items");
  const so = Number(maxRow[0].m) + 1;
  await run(
    "INSERT INTO menu_items (category_id, name, description, price, is_veg, is_special, sold_out, active, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      Number(b.category_id) || null,
      String(b.name).slice(0, 100),
      b.description ? String(b.description).slice(0, 200) : null,
      Number(b.price) || 0,
      Number(b.is_veg) ? 1 : 0,
      Number(b.is_special) ? 1 : 0,
      Number(b.sold_out) ? 1 : 0,
      b.active == null ? 1 : Number(b.active) ? 1 : 0,
      so,
      new Date().toISOString(),
    ]
  );
  return NextResponse.json({ ok: true });
}

export async function PATCH(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  const sets = [];
  const vals = [];
  for (const f of FIELDS) {
    if (f in b) {
      let v = b[f];
      if (NUMERIC.includes(f)) v = Number(v) || 0;
      else v = v == null ? null : String(v).slice(0, 200);
      sets.push(`${f} = ?`);
      vals.push(v);
    }
  }
  if (!sets.length) return NextResponse.json({ ok: false, error: "no fields" }, { status: 400 });
  vals.push(Number(b.id));
  await run(`UPDATE menu_items SET ${sets.join(", ")} WHERE id = ?`, vals);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  await run("DELETE FROM menu_items WHERE id = ?", [Number(b.id)]);
  return NextResponse.json({ ok: true });
}
