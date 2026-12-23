import Link from "next/link";
import Catalog from "@/components/products/Catalog";
import Cta from "@/components/sections/Cta";
import PageHero from "@/components/ui/PageHero";
import { categories, products } from "@/lib/products";
import { image } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("Agricultural Products from Bangladesh | AgroKagri", "B2B catalogue of fresh produce, frozen fish, nuts, maize, spices, seeds and jute products from a Bangladesh exporter.", "/products");

export default function Products() {
  const images = Object.fromEntries(products.map((p) => [p.slug, image(`products/${p.slug}`)]));
  return (
    <>
      <PageHero title="Commodity catalogue" intro="For importers and distributors. Ask us for current availability, specifications and packing." crumb={{ name: "Products", href: "/products" }}>
        <nav aria-label="Jump to category" className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => <Link key={c.id} href={`#${c.id}`} className="border border-line bg-white px-4 py-2.5 text-sm font-semibold hover:border-ink">{c.short}</Link>)}
        </nav>
      </PageHero>
      <Catalog images={images} />
      <Cta />
    </>
  );
}
