// Downloads the Unsplash photos listed in photos.json into public/images. Existing files are kept.
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..", "public", "images");
const base = process.env.UNSPLASH_BASE ?? "https://unsplash.com";
const photos = JSON.parse(await readFile(path.join(here, "photos.json"), "utf8"));
const types = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
const failed = [];

await Promise.all(Object.entries(photos).map(async ([slot, photo]) => {
  if (Object.values(types).some((ext) => existsSync(path.join(out, `${slot}.${ext}`)))) return;
  try {
    const url = photo.url ?? `${base}/photos/${photo.id}/download?force=true&w=${slot.startsWith("products/") ? 1200 : 2400}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    const ext = types[res.headers.get("content-type")?.split(";")[0]];
    if (!res.ok || !ext) throw new Error(`HTTP ${res.status}, ${res.headers.get("content-type")}`);
    await mkdir(path.dirname(path.join(out, slot)), { recursive: true });
    await writeFile(path.join(out, `${slot}.${ext}`), Buffer.from(await res.arrayBuffer()));
    console.log(`photo saved: ${slot}`);
  } catch (error) {
    const source = photo.url ?? `${base}/photos/${photo.id}`;
    failed.push(`${slot} (${source}): ${error.message}`);
  }
}));

// A missing photo must not stop the build.
if (failed.length) console.warn(`Could not download ${failed.length} photo(s):\n${failed.join("\n")}`);
