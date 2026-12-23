import Image from "next/image";
import Link from "next/link";
import { image } from "@/lib/images";
import type { BlogPost } from "@/lib/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  const src = image(post.image);

  return (
    <li className="reveal group border-t-2 border-ink">
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <span className="relative block aspect-[16/10] overflow-hidden bg-paper">
          {src && <Image src={src} alt={post.imageAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />}
        </span>
        <span className="block py-6">
          <span className="text-sm font-semibold text-muted">{post.category} · {post.readingTime}</span>
          <span className="h3 mt-3 block underline-offset-4 group-hover:underline">{post.title}</span>
          <span className="mt-3 block text-muted">{post.excerpt}</span>
          <span className="link mt-5 inline-block">Read article</span>
        </span>
      </Link>
    </li>
  );
}
