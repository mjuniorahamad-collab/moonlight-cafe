import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "./hash";

const NEON_URL = process.env.DATABASE_URL || "";
const USE_NEON = /^postgres/i.test(NEON_URL);

let _sq = null;
let _neonFn = null;
let _ready = null;

function sqlite() {
  if (!_sq) {
    const dir = path.join(process.cwd(), ".data");
    fs.mkdirSync(dir, { recursive: true });
    fs.mkdirSync(path.join(dir, "uploads"), { recursive: true });
    _sq = new DatabaseSync(path.join(dir, "app.db"));
  }
  return _sq;
}

async function neonFn() {
  if (!_neonFn) {
    const mod = await import("@neondatabase/serverless");
    _neonFn = mod.neon(NEON_URL);
  }
  return _neonFn;
}

function toPg(sql) {
  let i = 0;
  return sql.replace(/\?/g, () => `$${++i}`);
}

/** Query -> rows array */
export async function q(sql, params = []) {
  if (USE_NEON) {
    const fn = await neonFn();
    return await fn.query(toPg(sql), params);
  }
  return sqlite().prepare(sql).all(...params);
}

/** Execute -> statement result */
export async function run(sql, params = []) {
  if (USE_NEON) {
    const fn = await neonFn();
    return await fn.query(toPg(sql), params);
  }
  return sqlite().prepare(sql).run(...params);
}

export const isNeon = USE_NEON;

const ID = USE_NEON ? "SERIAL PRIMARY KEY" : "INTEGER PRIMARY KEY AUTOINCREMENT";
const REAL = USE_NEON ? "DOUBLE PRECISION" : "REAL";

const DDL = [
  `CREATE TABLE IF NOT EXISTS admin_users (id {ID}, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, created_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS sessions (id {ID}, token TEXT UNIQUE NOT NULL, admin_id INTEGER NOT NULL, expires_at TEXT NOT NULL, created_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS leads (id {ID}, type TEXT NOT NULL DEFAULT 'table', name TEXT NOT NULL, phone TEXT NOT NULL, event_type TEXT, event_date TEXT, guests TEXT, message TEXT, status TEXT NOT NULL DEFAULT 'New', source TEXT, created_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS categories (id {ID}, name TEXT UNIQUE NOT NULL, sort_order INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS menu_items (id {ID}, category_id INTEGER NOT NULL, name TEXT NOT NULL, description TEXT, price INTEGER, is_veg INTEGER DEFAULT 1, is_special INTEGER DEFAULT 0, sold_out INTEGER DEFAULT 0, active INTEGER DEFAULT 1, sort_order {REAL} DEFAULT 0, created_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS gallery_items (id {ID}, url TEXT NOT NULL, title TEXT, tag TEXT, sort_order {REAL} DEFAULT 0, created_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY, hours_text TEXT, notice_text TEXT, notice_visible INTEGER DEFAULT 0, updated_at TEXT)`,
];

// The previous photo set was withdrawn by the owner. Remove only its known
// local media URLs; uploaded gallery items with other URLs are untouched.
const RETIRED_GALLERY_FILES = [
  "01-night-exterior-main-led-sign.webp",
  "02-night-exterior-fairy-lights-close.webp",
  "04-day-exterior-side-angle.webp",
  "06-night-lawn-and-pergola-wide.webp",
];

// Known default title/tag pairs allow a safe refresh of retained rows.
// Custom Admin titles, tags and ordering on retained rows are not overwritten.
const LEGACY_GALLERY = {
  "03-day-exterior-front-wide.webp": [
    ["Day Front Elevation", "Exterior"],
    ["Moonlit Front — Wide View", "Exterior"],
    ["Restaurant Front — Wide View", "Exterior"],
  ],
  "05-night-entrance-gate.webp": [
    ["Main Gate at Night", "Exterior"],
    ["Rooftop Seating & String Lights", "Lawn"],
    ["Open-Air Seating & String Lights", "Exterior"],
  ],
  "07-night-lawn-pergola-palm-frame.webp": [
    ["Lawn Through the Palms", "Lawn"],
    ["Lawn with Palm Frames", "Lawn"],
    ["Palm-Lined Outdoor Lounge", "Lawn"],
  ],
  "08-night-lawn-stage-string-lights.webp": [
    ["Stage & String Lights", "Lawn"],
    ["Dining Lounge & TV", "Halls"],
    ["Dining Lounge & TV", "Lawn"],
  ],
  "09-banquet-hall-colorful-lanterns-wide.webp": [
    ["Lantern Hall — Wide View", "Halls"],
    ["Colorful Lantern Dining Hall", "Halls"],
  ],
  "10-dining-hall-lanterns-side-angle.webp": [
    ["Dining Lounge & Lanterns", "Halls"],
    ["Bamboo Dining Lounge", "Halls"],
  ],
  "11-banquet-hall-warm-wooden-green-sofas.webp": [
    ["Warm Wood Lounge — Olive Sofas", "Halls"],
    ["Green Wall AC Dining Lounge", "Halls"],
  ],
};

export function dbReady() {
  if (!_ready) _ready = init();
  return _ready;
}

async function init() {
  for (const stmt of DDL) await run(stmt.replace("{ID}", ID).replace("{REAL}", REAL));

  const admins = await q("SELECT COUNT(*) AS n FROM admin_users");
  if (!Number(admins[0].n)) {
    await run(
      "INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)",
      ["admin", hashPassword("moonlit2024"), new Date().toISOString()]
    );
  }

  const st = await q("SELECT COUNT(*) AS n FROM settings");
  if (!Number(st[0].n)) {
    await run(
      "INSERT INTO settings (id, hours_text, notice_text, notice_visible, updated_at) VALUES (1, ?, ?, 0, ?)",
      ["Mon–Sun: 12:00 PM – 12:00 AM", "", new Date().toISOString()]
    );
  }

  const cats = await q("SELECT COUNT(*) AS n FROM categories");
  if (!Number(cats[0].n)) {
    const now = new Date().toISOString();
    const catList = [
      ["Starters", 1],
      ["Main Course", 2],
      ["Breads & Rice", 3],
      ["Desserts & Drinks", 4],
    ];
    for (const [name, so] of catList) {
      await run("INSERT INTO categories (name, sort_order) VALUES (?, ?)", [name, so]);
    }
    const rows = await q("SELECT id, name FROM categories");
    const map = {};
    for (const r of rows) map[r.name] = r.id;
    // [category, name, price, veg, special, description]  -- SAMPLE preview prices
    const items = [
      ["Starters", "Paneer Tikka", 249, 1, 1, "Cottage cheese, tandoor-finished"],
      ["Starters", "Chilli Paneer", 269, 1, 0, ""],
      ["Starters", "Veg Spring Rolls", 179, 1, 0, ""],
      ["Starters", "Chicken Tikka", 329, 0, 0, ""],
      ["Starters", "Tandoori Chicken (Half)", 349, 0, 1, ""],
      ["Main Course", "Dal Makhani", 249, 1, 1, "Slow-cooked overnight"],
      ["Main Course", "Paneer Butter Masala", 279, 1, 0, ""],
      ["Main Course", "Kadhai Paneer", 269, 1, 0, ""],
      ["Main Course", "Mix Veg Curry", 219, 1, 0, ""],
      ["Main Course", "Butter Chicken", 379, 0, 1, ""],
      ["Main Course", "Chicken Curry", 329, 0, 0, ""],
      ["Breads & Rice", "Tandoori Roti", 15, 1, 0, ""],
      ["Breads & Rice", "Butter Naan", 45, 1, 0, ""],
      ["Breads & Rice", "Lachha Paratha", 55, 1, 0, ""],
      ["Breads & Rice", "Jeera Rice", 169, 1, 0, ""],
      ["Breads & Rice", "Veg Biryani", 249, 1, 0, ""],
      ["Breads & Rice", "Chicken Dum Biryani", 299, 0, 1, ""],
      ["Desserts & Drinks", "Gulab Jamun (2 pc)", 99, 1, 0, ""],
      ["Desserts & Drinks", "Vanilla Ice Cream", 89, 1, 0, ""],
      ["Desserts & Drinks", "Masala Chai", 49, 1, 0, ""],
      ["Desserts & Drinks", "Cold Coffee", 129, 1, 0, ""],
      ["Desserts & Drinks", "Soft Drinks", 60, 1, 0, ""],
    ];
    let so = 1;
    for (const [c, n, p, veg, sp, d] of items) {
      await run(
        "INSERT INTO menu_items (category_id, name, price, is_veg, is_special, description, active, sold_out, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, 0, ?, ?)",
        [map[c], n, p, veg, sp, d, so++, now]
      );
    }
  }

  const gal = await q("SELECT COUNT(*) AS n FROM gallery_items");
  const mp = path.join(process.cwd(), "public", "media", "photos.json");
  if (fs.existsSync(mp)) {
    const arr = JSON.parse(fs.readFileSync(mp, "utf8"));
    if (!Number(gal[0].n)) {
      const now = new Date().toISOString();
      let i = 1;
      for (const m of arr) {
        await run(
          "INSERT INTO gallery_items (url, title, tag, sort_order, created_at) VALUES (?, ?, ?, ?, ?)",
          [`/media/${m.file}`, m.title, m.tag, i++, now]
        );
      }
    }

    // Remove gallery rows that point to the withdrawn photo files.
    const currentFiles = new Set(arr.map((m) => m.file));
    for (const file of RETIRED_GALLERY_FILES) {
      if (!currentFiles.has(file)) {
        await run("DELETE FROM gallery_items WHERE url = ?", [`/media/${file}`]);
      }
    }

    // Refresh only untouched default rows when the approved photo set changes.
    // Custom admin titles, tags, ordering and uploaded gallery items remain untouched.
    for (const m of arr) {
      const legacy = LEGACY_GALLERY[m.file];
      if (!legacy) continue;
      const matches = legacy.map(() => "(title = ? AND tag = ?)").join(" OR ");
      const values = [m.title, m.tag, `/media/${m.file}`, ...legacy.flat()];
      await run(
        `UPDATE gallery_items SET title = ?, tag = ? WHERE url = ? AND (${matches})`,
        values
      );
    }
  }
}
