"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { categories, products, type Product } from "@/lib/products";

type Images = Record<string, string | undefined>;

function Tile({ p, src, tint }: { p: Product; src?: string; tint: string }) {
  return (
    <li className="group flex flex-col">
      <Link href={`/products/${p.slug}`} className="block">
        {src ? (
          <>
            <span className="relative block aspect-[4/3] overflow-hidden" style={{ backgroundColor: tint }}>
              <Image src={src} alt={p.name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
            </span>
            <span className="mt-4 block font-bold underline-offset-4 group-hover:underline">{p.name}</span>
          </>
        ) : (
          <span className="flex aspect-[4/3] items-end p-4 sm:p-6" style={{ backgroundColor: tint }}>
            <span className="h3 underline-offset-4 group-hover:underline">{p.name}</span>
          </span>
        )}
      </Link>
      <Link href={`/contact?product=${p.slug}`} className="mt-1 self-start py-1 text-sm text-muted underline">Enquire<span className="sr-only"> about {p.name}</span></Link>
    </li>
  );
}

/** Each category has its own arrangement so the catalogue does not read as one repeated grid. */
const columns: Record<string, string> = {
  "fresh-produce": "grid-cols-2 lg:grid-cols-4",
  "fish-seafood": "grid-cols-1 sm:grid-cols-2",
  "nuts-commodities": "grid-cols-2 lg:grid-cols-4",
  "spices-dried": "grid-cols-2 sm:grid-cols-3",
  seeds: "grid-cols-2 lg:grid-cols-4",
  jute: "grid-cols-2 sm:grid-cols-3",
  other: "grid-cols-2 sm:grid-cols-3",
};

export default function Catalog({ images }: { images: Images }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const found = products.filter((p) => p.name.toLowerCase().includes(q));

  return (
    <div className="wrap py-12">
      <label className="block max-w-md text-sm font-bold">
        Search products
        <input type="search" className="control text-base" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <p role="status" className="mt-3 text-sm text-muted">{q ? `${found.length} of ${products.length} products match.` : `${products.length} products.`}</p>
      {!found.length && (
        <p className="mt-8">No product matches “{query}”. Clear the search, or <Link href="/contact?product=other" className="link">ask us about it</Link>.</p>
      )}
      {categories.map((c) => {
        const list = found.filter((p) => p.categoryId === c.id);
        if (!list.length) return null;
        return (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="mt-14 border-t-2 border-ink pt-8 md:mt-20">
            <div className="mb-8 grid gap-3 md:grid-cols-2 md:items-end">
              <h2 id={`${c.id}-title`} className="h2">{c.name}</h2>
              <p className="text-muted">{c.text}</p>
            </div>
            <ul className={`grid gap-x-5 gap-y-8 ${columns[c.id]}`}>
              {list.map((p) => <Tile key={p.slug} p={p} src={images[p.slug]} tint={c.tint} />)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
