import crypto from "node:crypto";
import { cookies } from "next/headers";
import { q, run, dbReady } from "./db";
import { verifyPassword } from "./hash";

export const COOKIE = "am_session";
const WEEK = 7 * 864e5;

export async function createSession(adminId) {
  await dbReady();
  const token = crypto.randomBytes(32).toString("hex");
  const exp = new Date(Date.now() + WEEK).toISOString();
  await run(
    "INSERT INTO sessions (token, admin_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
    [token, adminId, exp, new Date().toISOString()]
  );
  return token;
}

export function sessionCookie(token) {
  return {
    name: COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: !!process.env.VERCEL,
    path: "/",
    maxAge: 7 * 86400,
  };
}

export async function getAdmin() {
  await dbReady();
  const ck = await cookies();
  const token = ck.get(COOKIE)?.value;
  if (!token) return null;
  const rows = await q(
    "SELECT a.id, a.username FROM sessions s JOIN admin_users a ON a.id = s.admin_id WHERE s.token = ? AND s.expires_at > ?",
    [token, new Date().toISOString()]
  );
  return rows[0] || null;
}

export async function destroySession() {
  const ck = await cookies();
  const token = ck.get(COOKIE)?.value;
  if (token) await run("DELETE FROM sessions WHERE token = ?", [token]);
}

export async function login(password) {
  await dbReady();
  const rows = await q("SELECT id, password_hash FROM admin_users ORDER BY id LIMIT 1");
  if (!rows.length) return null;
  if (!verifyPassword(password || "", rows[0].password_hash)) return null;
  return await createSession(rows[0].id);
}
