import { NextResponse } from "next/server";
import { getAdmin } from "../../../lib/auth";
import { q, run, dbReady } from "../../../lib/db";

export async function GET() {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const categories = await q("SELECT id, name, sort_order FROM categories ORDER BY sort_order, id");
  return NextResponse.json({ categories });
}

export async function POST(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || "").trim().slice(0, 60);
  if (!name) return NextResponse.json({ ok: false, error: "Name required" }, { status: 400 });
  try {
    const maxRow = await q("SELECT COALESCE(MAX(sort_order), 0) AS m FROM categories");
    await run("INSERT INTO categories (name, sort_order) VALUES (?, ?)", [
      name,
      Number(maxRow[0].m) + 1,
    ]);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Category already exists" }, { status: 400 });
  }
}

export async function DELETE(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  const id = Number(b.id);
  const items = await q("SELECT COUNT(*) AS n FROM menu_items WHERE category_id = ?", [id]);
  if (Number(items[0].n) > 0) {
    return NextResponse.json(
      { ok: false, error: "Pehle is category ke items delete/move karo" },
      { status: 400 }
    );
  }
  await run("DELETE FROM categories WHERE id = ?", [id]);
  return NextResponse.json({ ok: true });
}
