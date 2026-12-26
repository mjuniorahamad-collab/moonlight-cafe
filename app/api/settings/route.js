import { NextResponse } from "next/server";
import { getAdmin } from "../../../lib/auth";
import { q, run, dbReady } from "../../../lib/db";

export async function GET() {
  await dbReady();
  const rows = await q("SELECT hours_text, notice_text, notice_visible FROM settings WHERE id = 1");
  return NextResponse.json(rows[0] || { hours_text: "", notice_text: "", notice_visible: 0 });
}

export async function PUT(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  await run(
    "UPDATE settings SET hours_text = ?, notice_text = ?, notice_visible = ?, updated_at = ? WHERE id = 1",
    [
      String(b.hours_text ?? "").slice(0, 120),
      String(b.notice_text ?? "").slice(0, 160),
      Number(b.notice_visible) ? 1 : 0,
      new Date().toISOString(),
    ]
  );
  return NextResponse.json({ ok: true });
}
