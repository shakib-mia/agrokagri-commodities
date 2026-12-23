import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/company";
import { categories } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="on-dark border-t-4 border-sun bg-ink text-sm text-white">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1.4fr]">
        <div>
          <Image src="/logo.svg" alt="AgroKagri Commodities logo" width={104} height={70} />
          <p className="mt-5 text-base font-semibold">{site.tagline}</p>
          <p className="mt-2 text-white/70">Exporter, importer and trader based in Chittagong, Bangladesh.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3">
          {nav.map((n) => <Link key={n.href} href={n.href} className="hover:underline">{n.label}</Link>)}
        </nav>
        <nav aria-label="Product categories" className="flex flex-col items-start gap-3">
          {categories.map((c) => <Link key={c.id} href={`/products#${c.id}`} className="hover:underline">{c.name}</Link>)}
        </nav>
        <address className="space-y-3 break-words not-italic">
          <p>{site.office}</p>
          {site.phones.map((p) => <a key={p.href} href={p.href} className="block hover:underline">{p.label}</a>)}
          <a href={`mailto:${site.email}`} className="block underline">{site.email}</a>
          <a href={site.facebook} className="block underline">Facebook</a>
        </address>
      </div>
      <p className="wrap border-t border-white/15 py-6 text-white/70">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
