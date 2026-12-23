import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/blog/BlogCard";
import Cta from "@/components/sections/Cta";
import { Breadcrumbs } from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import { blogPosts } from "@/lib/blog";
import { image } from "@/lib/images";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => blogPosts.map(({ slug }) => ({ slug }));

const findPost = async ({ params }: Props) => {
  const { slug } = await params;
  return blogPosts.find((post) => post.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await findPost(props);
  if (!post) return {};

  return meta(`${post.title} | AgroKagri Commodities`, post.excerpt, `/blog/${post.slug}`);
}

export default async function BlogPostPage(props: Props) {
  const post = await findPost(props);
  if (!post) notFound();

  const cover = image(post.image);
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <header className="bg-paper">
        <div className="wrap pb-12 pt-8 md:pb-16">
          <Breadcrumbs trail={[{ name: "Blog", href: "/blog" }]} current={{ name: post.title, href: `/blog/${post.slug}` }} />
          <p className="mt-10 text-sm font-bold text-muted">{post.category} · {post.readingTime}</p>
          <h1 className="h1 enter mt-4 max-w-4xl">{post.title}</h1>
          <p className="lead mt-6">{post.excerpt}</p>
        </div>
      </header>
      {cover && <Photo src={cover} alt={post.imageAlt} sizes="100vw" priority className="h-72 md:h-[34rem]" />}
      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)] lg:gap-20">
        <article className="max-w-3xl">
          {post.sections.map((section) => (
            <section key={section.heading} className="mb-10 last:mb-0">
              <h2 className="h2 text-2xl md:text-3xl">{section.heading}</h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
          <Link href="/blog" className="link mt-10 inline-block">Back to all insights</Link>
        </article>
        <aside className="self-start border-t-4 border-sun bg-paper p-6 lg:sticky lg:top-28">
          <h2 className="h3">Planning a shipment?</h2>
          <p className="mt-3 text-muted">Tell us the product, volume, destination and timing you have in mind.</p>
          <Link href="/contact" className="btn btn-primary mt-6 w-full">Contact our team</Link>
        </aside>
      </div>
      {relatedPosts.length > 0 && (
        <section className="band bg-paper">
          <div className="wrap">
            <h2 className="h2">More insights</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {relatedPosts.map((item) => <BlogCard key={item.slug} post={item} />)}
            </ul>
          </div>
        </section>
      )}
      <Cta />
    </>
  );
}
