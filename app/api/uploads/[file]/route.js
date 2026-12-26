import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

const TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

export async function GET(req, { params }) {
  const { file } = await params;
  const clean = String(file || "").replace(/[^a-zA-Z0-9._-]/g, "");
  if (!clean || clean.includes("..")) return new NextResponse("Not found", { status: 404 });
  const p = path.join(process.cwd(), ".data", "uploads", clean);
  if (!fs.existsSync(p)) return new NextResponse("Not found", { status: 404 });
  const buf = fs.readFileSync(p);
  const type = TYPES[path.extname(clean).toLowerCase()] || "application/octet-stream";
  return new NextResponse(buf, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
