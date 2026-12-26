import { NextResponse } from "next/server";
import { getAdmin } from "../../../lib/auth";
import { q, dbReady } from "../../../lib/db";

export async function GET() {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const one = async (sql, params = []) => Number((await q(sql, params))[0].n);
  const today = new Date().toISOString().slice(0, 10);
  const stats = {
    leadsNew: await one("SELECT COUNT(*) AS n FROM leads WHERE status = 'New'"),
    leadsToday: await one("SELECT COUNT(*) AS n FROM leads WHERE substr(created_at, 1, 10) = ?", [
      today,
    ]),
    leadsConfirmed: await one("SELECT COUNT(*) AS n FROM leads WHERE status = 'Confirmed'"),
    leadsTotal: await one("SELECT COUNT(*) AS n FROM leads"),
    menuActive: await one("SELECT COUNT(*) AS n FROM menu_items WHERE active = 1"),
    galleryCount: await one("SELECT COUNT(*) AS n FROM gallery_items"),
    recent: await q("SELECT id, name, phone, type, event_type, event_date, guests, status, created_at FROM leads ORDER BY id DESC LIMIT 5"),
  };
  return NextResponse.json(stats);
}
