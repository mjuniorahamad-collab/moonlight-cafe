import fs from "node:fs";
import path from "node:path";

export function photoManifest() {
  const p = path.join(process.cwd(), "public", "media", "photos.json");
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

export function photoByPrefix(prefix) {
  const m = photoManifest().find((x) => x.file.startsWith(prefix));
  return m ? `/media/${m.file}` : "/media/photos.json";
}
