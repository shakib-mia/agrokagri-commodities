import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { productsIn } from "./products";

/** Returns the public URL of public/images/<name>.(avif|webp|jpg|png), if supplied. Checked at build time. */
export function image(name: string): string | undefined {
  const ext = ["avif", "webp", "jpg", "png"].find((e) => existsSync(path.join(process.cwd(), "public", "images", `${name}.${e}`)));
  return ext && `/images/${name}.${ext}`;
}

/** First available product photo in a category, used as its cover. */
export const categoryImage = (id: string) => productsIn(id).map((p) => image(`products/${p.slug}`)).find(Boolean);
