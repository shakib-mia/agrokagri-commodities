import Link from "next/link";
import Cta from "@/components/sections/Cta";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import { ceo, recognition, site } from "@/lib/company";
import { categories } from "@/lib/products";
import { image } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("About Us | AgroKagri Commodities, Chittagong", "The background, business scope, philosophy and leadership of AgroKagri Commodities, an agricultural commodities trader registered in Chittagong, Bangladesh.", "/about");

const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="grid gap-6 border-t border-line py-14 md:grid-cols-[1fr_2fr] md:gap-16 md:py-20">
    <h2 className="h3">{title}</h2>
    <div className="max-w-2xl space-y-5 text-lg">{children}</div>
  </section>
);

export default function About() {
  const top = image("about"), heritage = image("heritage");
  return (
    <>
      <PageHero title="A trading partner rooted in Chittagong" intro="Connecting Bangladesh’s agricultural resources with international business requirements." crumb={{ name: "About us", href: "/about" }} />
      {top && <Photo src={top} alt="Sunset over rice fields in Sonagazi, Bangladesh" sizes="100vw" priority className="h-72 md:h-[28rem]" />}
      <div className="wrap">
        <Row title="Company overview">
          <p className="text-2xl font-semibold leading-snug">AgroKagri Commodities is a Bangladesh-based trading company focused on responsible sourcing, clear specifications and dependable buyer communication.</p>
          <p className="text-base text-muted">Corporate office: {site.office}</p>
        </Row>
        <Row title="Business background">
          <p>We are an associate of a group of companies with, as recorded in our profile, a decade of experience in international agro-product trade as importers, exporters, agents and traders.</p>
        </Row>
        <Row title="Business scope">
          <p>We export, import and trade across seven categories:</p>
          <ul className="grid text-base sm:grid-cols-2 sm:gap-x-8">
            {categories.map((c) => <li key={c.id} className="border-b border-line py-3"><Link href={`/products#${c.id}`} className="hover:underline">{c.name}</Link></li>)}
          </ul>
        </Row>
      </div>

      <section className="band bg-sun">
        <div className="wrap">
          <h2 className="h1 max-w-4xl lg:text-7xl">{site.tagline}</h2>
          <p className="mt-8 max-w-2xl text-lg">Food from the land is essential to human life. That is why we care about the whole journey, from handpicking and harvest to final packing, and aim for relationships that last beyond a single shipment.</p>
        </div>
      </section>

      <section className="band bg-paper">
        <div className={`wrap grid gap-10 lg:gap-20 ${heritage ? "lg:grid-cols-2 lg:items-center" : ""}`}>
          <div>
            <h2 className="h2">Bangladesh agricultural heritage</h2>
            <p className="lead mt-6">Bangladesh has a rich culture, fertile land and dedicated farmers. We take pride in exporting what they grow.</p>
          </div>
          {heritage && <Photo src={heritage} alt="Two workers walking through a field at dusk in Savar, Bangladesh" className="aspect-[4/3]" />}
        </div>
      </section>

      <div className="wrap">
        <Row title="Leadership">
          <figure>
            <blockquote className="border-l-4 border-leaf pl-6 text-2xl font-semibold leading-snug">“{ceo.quote}”</blockquote>
            <figcaption className="mt-5 text-base"><strong>{ceo.name}</strong>, {ceo.role}</figcaption>
          </figure>
        </Row>
        <Row title="Recognition"><p>Our company profile lists the {recognition}.</p></Row>
      </div>
      <Cta title="Looking for a supply partner in Bangladesh?" />
    </>
  );
}
