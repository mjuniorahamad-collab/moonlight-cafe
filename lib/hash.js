import crypto from "node:crypto";

export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(pw), salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(pw, stored) {
  try {
    const [salt, h] = String(stored).split(":");
    if (!salt || !h) return false;
    const test = crypto.scryptSync(String(pw), salt, 64);
    const hb = Buffer.from(h, "hex");
    return hb.length === test.length && crypto.timingSafeEqual(test, hb);
  } catch {
    return false;
  }
}
