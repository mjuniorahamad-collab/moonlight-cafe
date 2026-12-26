import { NextResponse } from "next/server";
import { login, getAdmin, destroySession, sessionCookie, COOKIE } from "../../../lib/auth";
import { q, run } from "../../../lib/db";
import { hashPassword, verifyPassword } from "../../../lib/hash";

export async function GET() {
  const a = await getAdmin();
  return NextResponse.json({ authed: !!a, admin: a });
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const action = body.action || "login";

  if (action === "login") {
    const token = await login(body.password || "");
    if (!token) return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(sessionCookie(token));
    return res;
  }

  if (action === "logout") {
    await destroySession();
    const res = NextResponse.json({ ok: true });
    res.cookies.set({ name: COOKIE, value: "", maxAge: 0, path: "/" });
    return res;
  }

  if (action === "password") {
    const a = await getAdmin();
    if (!a) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
    const rows = await q("SELECT password_hash FROM admin_users WHERE id = ?", [a.id]);
    if (!rows.length || !verifyPassword(body.current || "", rows[0].password_hash)) {
      return NextResponse.json({ ok: false, error: "Current password is wrong" }, { status: 400 });
    }
    if (!body.next || String(body.next).length < 8) {
      return NextResponse.json(
        { ok: false, error: "New password min 8 characters" },
        { status: 400 }
      );
    }
    await run("UPDATE admin_users SET password_hash = ? WHERE id = ?", [
      hashPassword(body.next),
      a.id,
    ]);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: "unknown action" }, { status: 400 });
}
