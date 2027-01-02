import { NextResponse } from "next/server";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { getAdmin } from "../../../lib/auth";
import { q, run, dbReady } from "../../../lib/db";

const EXT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};
const ALLOWED_EXTENSIONS = new Set(Object.keys(EXT_TYPES));
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

function cloudEnabled() {
  return !!(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

async function cloudUpload(buf, name) {
  const { v2 } = await import("cloudinary");
  v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return new Promise((resolve, reject) => {
    const s = v2.uploader.upload_stream(
      { folder: "ajay-moonlit", resource_type: "image", public_id: path.parse(name).name },
      (err, res) => (err ? reject(err) : resolve(res))
    );
    s.end(buf);
  });
}

export async function GET() {
  await dbReady();
  const items = await q("SELECT id, url, title, tag, sort_order FROM gallery_items ORDER BY sort_order, id");
  return NextResponse.json({ items });
}

export async function POST(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false, error: "bad form" }, { status: 400 });
  const files = form.getAll("files").filter(Boolean);
  if (!files.length) {
    return NextResponse.json({ ok: false, error: "Choose at least one photo" }, { status: 400 });
  }
  const tag = String(form.get("tag") || "Exterior").slice(0, 30);
  const maxRow = await q("SELECT COALESCE(MAX(sort_order), 0) AS m FROM gallery_items");
  let so = Number(maxRow[0].m) + 1;
  let count = 0;

  // Validate the complete batch before writing anything, so one bad file
  // cannot leave a partially uploaded gallery.
  for (const file of files) {
    const ext = (path.extname(file.name || "") || "").toLowerCase();
    if (
      !file.arrayBuffer ||
      file.size === 0 ||
      !ALLOWED_EXTENSIONS.has(ext) ||
      (file.type && !file.type.startsWith("image/")) ||
      file.size > MAX_UPLOAD_BYTES
    ) {
      return NextResponse.json(
        { ok: false, error: "Use JPG, PNG, WebP, GIF or AVIF images up to 10 MB each" },
        { status: 400 }
      );
    }
  }

  for (const file of files) {
    const buf = Buffer.from(await file.arrayBuffer());
    if (!buf.length || buf.length > MAX_UPLOAD_BYTES) continue;
    const ext = path.extname(file.name || "").toLowerCase();
    let url = "";
    if (cloudEnabled()) {
      try {
        const res = await cloudUpload(buf, file.name || `upload-${Date.now()}`);
        url = res.secure_url;
      } catch (e) {
        return NextResponse.json(
          { ok: false, error: "Cloudinary upload failed: " + (e?.message || "unknown") },
          { status: 500 }
        );
      }
    } else {
      const dir = path.join(process.cwd(), ".data", "uploads");
      fs.mkdirSync(dir, { recursive: true });
      const name = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
      await fsp.writeFile(path.join(dir, name), buf);
      url = `/api/uploads/${name}`;
    }
    const title = path
      .parse(file.name || "photo")
      .name.replace(/[-_]+/g, " ")
      .slice(0, 90);
    await run(
      "INSERT INTO gallery_items (url, title, tag, sort_order, created_at) VALUES (?, ?, ?, ?, ?)",
      [url, title, tag, so++, new Date().toISOString()]
    );
    count++;
  }
  return NextResponse.json({ ok: true, count });
}

export async function PATCH(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  const sets = [];
  const vals = [];
  for (const f of ["title", "tag", "sort_order"]) {
    if (f in b) {
      const v = f === "sort_order" ? Number(b.sort_order) || 0 : String(b[f]).slice(0, 90);
      sets.push(`${f} = ?`);
      vals.push(v);
    }
  }
  if (!sets.length) return NextResponse.json({ ok: false, error: "no fields" }, { status: 400 });
  vals.push(Number(b.id));
  await run(`UPDATE gallery_items SET ${sets.join(", ")} WHERE id = ?`, vals);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req) {
  const a = await getAdmin();
  if (!a) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await dbReady();
  const b = await req.json().catch(() => ({}));
  const rows = await q("SELECT url FROM gallery_items WHERE id = ?", [Number(b.id)]);
  if (rows.length && String(rows[0].url).startsWith("/api/uploads/")) {
    const name = String(rows[0].url).split("/").pop().replace(/[^a-zA-Z0-9._-]/g, "");
    const p = path.join(process.cwd(), ".data", "uploads", name);
    fsp.unlink(p).catch(() => {});
  }
  await run("DELETE FROM gallery_items WHERE id = ?", [Number(b.id)]);
  return NextResponse.json({ ok: true });
}
