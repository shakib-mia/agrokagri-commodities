import Link from "next/link";
import { site } from "@/lib/company";
import { jsonLd } from "@/lib/seo";

type Crumb = { name: string; href: string };

export function Breadcrumbs({ trail, current }: { trail?: Crumb[]; current: Crumb }) {
  const all = [{ name: "Home", href: "/" }, ...(trail ?? []), current];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: site.url + c.href })) };
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap gap-x-2">
        {all.map((c, i) => (
          <li key={c.href} className="flex gap-2">
            {i < all.length - 1 ? <><Link href={c.href} className="underline">{c.name}</Link><span aria-hidden>/</span></> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
    </nav>
  );
}

export default function PageHero({ title, intro, crumb, children }: { title: string; intro: string; crumb: Crumb; children?: React.ReactNode }) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="wrap pb-14 pt-8 md:pb-20">
        <Breadcrumbs current={crumb} />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h1 className="h1 enter">{title}</h1>
          <p className="lead">{intro}</p>
        </div>
        {children}
      </div>
    </header>
  );
}
