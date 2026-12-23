import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/company";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...nav.map((n) => n.href), ...products.filter((p) => p.details).map((p) => `/products/${p.slug}`)];
  return paths.map((p) => ({ url: site.url + p }));
}
