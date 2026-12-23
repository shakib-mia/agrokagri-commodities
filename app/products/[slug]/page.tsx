import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/sections/Cta";
import Photo from "@/components/ui/Photo";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { categoryOf, products, productsIn } from "@/lib/products";
import { image } from "@/lib/images";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return products.find((p) => p.slug === slug);
};

export async function generateMetadata(props: Props) {
  const p = await find(props);
  if (!p) return {};
  return {
    ...meta(`${p.name} from Bangladesh | AgroKagri Commodities`, `Send a trade enquiry about ${p.name.toLowerCase()} to AgroKagri Commodities, Chittagong.`, `/products/${p.slug}`),
    robots: { index: Boolean(p.details), follow: true },
  };
}

export default async function ProductPage(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  const category = categoryOf(p), src = image(`products/${p.slug}`);
  const related = productsIn(p.categoryId).filter((x) => x.slug !== p.slug);
  const d = p.details;

  return (
    <>
      <div className="wrap pb-20 pt-8">
        <Breadcrumbs trail={[{ name: "Products", href: "/products" }]} current={{ name: p.name, href: `/products/${p.slug}` }} />
        <div className={`mt-10 grid gap-10 ${src ? "lg:grid-cols-2 lg:gap-16" : "max-w-3xl"}`}>
          {src && <Photo src={src} alt={p.name} priority className="aspect-[4/3] self-start" />}
          <div>
            <h1 className="h1">{p.name}</h1>
            <p className="mt-4"><Link href={`/products#${category.id}`} className="link">{category.name}</Link></p>
            <p className="lead mt-7">{d?.overview ?? `${p.name} is listed in our ${category.name.toLowerCase()} range for trade buyers. Send us your requirement and we will reply with what we can offer.`}</p>
            {d?.applications && <><h2 className="h3 mt-8">Applications</h2><ul className="mt-3 list-disc pl-5">{d.applications.map((a) => <li key={a}>{a}</li>)}</ul></>}
            {d?.specifications && <><h2 className="h3 mt-8">Specifications</h2><dl className="mt-3">{d.specifications.map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-line py-3"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl></>}
            {d?.packaging && <><h2 className="h3 mt-8">Packaging</h2><p className="mt-3">{d.packaging}</p></>}
            <h2 className="h3 mt-10 border-t-2 border-ink pt-6">Include in your enquiry</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              <li>Quantity you need</li>
              <li>Destination country and port</li>
              <li>Grade, size or specification requirements</li>
              <li>Packing preferences and timing</li>
            </ul>
            <Link href={`/contact?product=${p.slug}`} className="btn btn-primary mt-8">Enquire about {p.name}</Link>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="bg-paper py-16">
          <div className="wrap">
            <h2 className="h3">More in {category.name}</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((x) => <li key={x.slug} className="border-b border-line"><Link href={`/products/${x.slug}`} className="block py-4 font-semibold hover:underline">{x.name}</Link></li>)}
            </ul>
          </div>
        </section>
      )}
      <Cta />
    </>
  );
}
