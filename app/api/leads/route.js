import { NextResponse } from "next/server";
import { getAdmin } from "../../../lib/auth";
import { q, run, dbReady } from "../../../lib/db";

const STATUSES = ["New", "Contacted", "Confirmed", "Done"];

export async function GET() {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const leads = await q("SELECT * FROM leads ORDER BY id DESC LIMIT 300");
  return NextResponse.json({ leads });
}

export async function POST(req) {
  await dbReady();
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || "").trim();
  const phone = String(b.phone || "").trim();
  const digits = phone.replace(/\D/g, "");
  if (name.length < 2)
    return NextResponse.json({ ok: false, error: "Please enter your name" }, { status: 400 });
  if (digits.length < 10 || digits.length > 13)
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit phone number" },
      { status: 400 }
    );
  const type = b.type === "event" ? "event" : "table";
  await run(
    "INSERT INTO leads (type, name, phone, event_type, event_date, guests, message, status, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'New', 'website', ?)",
    [
      type,
      name,
      phone,
      String(b.event_type || "").slice(0, 80) || null,
      String(b.event_date || b.date || "").slice(0, 20) || null,
      String(b.guests || "").slice(0, 10) || null,
      String(b.message || "").slice(0, 500) || null,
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
  if (!STATUSES.includes(b.status))
    return NextResponse.json({ ok: false, error: "bad status" }, { status: 400 });
  await run("UPDATE leads SET status = ? WHERE id = ?", [b.status, Number(b.id)]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  await run("DELETE FROM leads WHERE id = ?", [Number(b.id)]);
  return NextResponse.json({ ok: true });
}
