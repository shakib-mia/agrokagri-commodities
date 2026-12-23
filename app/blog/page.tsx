import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import Cta from "@/components/sections/Cta";
import PageHero from "@/components/ui/PageHero";
import { blogPosts } from "@/lib/blog";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "Agricultural Trade Insights | AgroKagri Commodities",
  "Practical guides for agricultural commodity buyers, from writing a clear enquiry to planning fresh produce shipments.",
  "/blog",
);

export default function BlogIndex() {
  return (
    <>
      <PageHero
        title="Insights for agricultural trade"
        intro="Practical reading for buyers working with agricultural commodities, product specifications and international shipments."
        crumb={{ name: "Blog", href: "/blog" }}
      />
      <section className="wrap py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="text-sm font-semibold text-muted">Guides and perspectives</p>
            <h2 className="h2 mt-2">Latest articles</h2>
          </div>
          <Link href="/contact" className="link">Discuss a sourcing requirement</Link>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </ul>
      </section>
      <Cta title="Have a question about a product or shipment?" text="Share your commodity, destination and requirements with our team." />
    </>
  );
}
