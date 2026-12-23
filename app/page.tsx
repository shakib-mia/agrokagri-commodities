import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import Cta from "@/components/sections/Cta";
import Photo from "@/components/ui/Photo";
import Image from "next/image";
import WorldPlot from "@/components/markets/WorldPlot";
import { ceo, commitments, recognition, site } from "@/lib/company";
import { categories, products, productsIn } from "@/lib/products";
import { blogPosts } from "@/lib/blog";
import { regions } from "@/lib/markets";
import { categoryImage, image } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("Agricultural Exporter in Bangladesh | AgroKagri Commodities", "Chittagong-based exporter, importer and trader of fresh produce, seafood, spices, seeds, nuts and jute products for international B2B buyers.", "/");

export default function Home() {
  const hero = image("hero"), heritage = image("heritage");
  return (
    <>
      <section className="bg-paper">
        <div className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="enter self-center">
            <p className="mb-6 border-l-4 border-sun pl-4 font-semibold">{site.tagline}</p>
            <h1 className="h1 lg:text-[3.4rem]">Dependable agricultural commodities from Bangladesh.</h1>
            <p className="lead mt-7">AgroKagri Commodities connects international importers, distributors, wholesalers and food processors with produce and commodities sourced from Bangladesh.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">Request a quote</Link>
              <Link href="/products" className="btn btn-line">Explore products</Link>
            </div>
          </div>
          <div className="border-t-4 border-ink bg-white">
            <h2 className="px-5 py-4 text-sm font-bold sm:px-7">What we trade</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.id} className="border-t border-line">
                  <Link href={`/products#${c.id}`} className="group flex items-center gap-4 px-5 py-3.5 hover:bg-paper sm:px-7">
                    <span>
                      <span className="block font-semibold group-hover:underline">{c.name}</span>
                      <span className="block text-sm text-muted">{productsIn(c.id).map((p) => p.name.replace(/^Fresh |^Dried /, "")).join(", ")}</span>
                    </span>
                    {categoryImage(c.id) && <Image src={categoryImage(c.id)!} alt="" width={64} height={64} className="ml-auto size-14 shrink-0 object-cover" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {hero && <Photo src={hero} alt="A field with trees in Comilla, Bangladesh" priority sizes="100vw" className="h-72 md:h-[30rem]" />}
      </section>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="h2 reveal">A trading business rooted in Chittagong</h2>
          <div>
            <p className="text-lg">AgroKagri is an associate of a group of companies whose profile records a decade of international agro-product trade as importers, exporters, agents and traders.</p>
            <Link href="/about" className="link mt-6 inline-block">About the company</Link>
          </div>
        </div>
        <dl className="wrap mt-16 grid border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
          {[["Base", "Chittagong, Bangladesh"], ["Business", "Export, import and trading"], ["Catalogue", `${products.length} products in ${categories.length} categories`]].map(([k, v]) => (
            <div key={k} className="border-b border-line py-7 last:border-0 sm:border-0 sm:px-8 sm:first:pl-0">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="h3 mt-2">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band border-t border-line">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="h2">Seven product categories</h2>
            <Link href="/products" className="link">View all {products.length} products</Link>
          </div>
          <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-12">
            {categories.map((c, i) => {
              const cover = categoryImage(c.id);
              return (
                <Link key={c.id} href={`/products#${c.id}`} style={{ backgroundColor: c.tint }}
                  className={`group flex min-h-56 flex-col ${["lg:col-span-6", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-6", "sm:col-span-2 lg:col-span-12 lg:min-h-40"][i]}`}>
                  {cover && <span className="relative block h-56 overflow-hidden"><Image src={cover} alt="" fill sizes="(max-width: 1024px) 50vw, 40vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" /></span>}
                  <span className="mt-auto block p-7">
                    <span className="h3 block underline-offset-4 group-hover:underline">{c.name}</span>
                    <span className="mt-2 block max-w-sm text-sm">{c.text}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-28">
            <h2 className="h2">Our trade commitments</h2>
            <p className="mt-5 text-muted">Six principles from our company profile.</p>
            <Link href="/quality-assurance" className="link mt-6 inline-block">How we approach quality</Link>
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {commitments.map((c) => (
              <div key={c.title} className="reveal border-t-2 border-ink py-6">
                <dt className="h3">{c.title}</dt>
                <dd className="mt-2 text-muted">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark band bg-ink text-white">
        <div className="wrap">
          <h2 className="h2 max-w-2xl">Destinations in our company profile</h2>
          <p className="mt-5 max-w-xl text-white/75">These are historical listings. Ask us to confirm service to your port.</p>
          <div className="mt-12"><WorldPlot /></div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-7 font-semibold">
            {regions.map((r) => <li key={r.name}>{r.name}</li>)}
          </ul>
          <Link href="/markets" className="link mt-8 inline-block">View destinations by region</Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <h2 className="h2">Bangladesh’s agricultural heritage</h2>
            <p className="lead mt-6">Fertile land, long farming traditions and hard-working farmers give Bangladesh real strength in agriculture.</p>
          </div>
          {heritage
            ? <Photo src={heritage} alt="Two workers walking through a field at dusk in Savar, Bangladesh" className="aspect-[4/3]" />
            : <p className="border-l-4 border-sun pl-7 text-2xl font-semibold leading-snug md:text-3xl">Their work supports the national economy, and we are proud to carry Made in Bangladesh produce to buyers abroad.</p>}
        </div>
      </section>

      <section className="band bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-20">
          <figure>
            <h2 className="text-sm font-bold">From our Chief Executive</h2>
            <blockquote className="mt-6 text-2xl font-semibold leading-snug md:text-4xl md:leading-snug">“{ceo.quote}”</blockquote>
            <figcaption className="mt-7"><strong>{ceo.name}</strong>, {ceo.role}</figcaption>
          </figure>
          <div className="self-end border-t-4 border-sun pt-6">
            <h2 className="h3">Recognition</h2>
            <p className="mt-3 text-muted">Listed in our company profile: {recognition}.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-muted">Guides and perspectives</p>
              <h2 className="h2 mt-2">Insights for agricultural trade</h2>
            </div>
            <Link href="/blog" className="link">Explore all articles</Link>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
