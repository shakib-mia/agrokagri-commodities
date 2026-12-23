import Cta from "@/components/sections/Cta";
import WorldPlot from "@/components/markets/WorldPlot";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import { regions } from "@/lib/markets";
import { image } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("International Markets | AgroKagri Commodities", "Historical export destinations listed in the AgroKagri Commodities company profile, grouped by region.", "/markets");

export default function Markets() {
  const logistics = image("logistics");
  return (
    <>
      <PageHero title="Markets by region" intro="These destinations come from our company profile. They are a historical listing, not a statement of current shipments." crumb={{ name: "Markets", href: "/markets" }} />
      <section className="on-dark bg-ink py-14 text-white md:py-20"><div className="wrap"><WorldPlot /></div></section>
      <section className="band">
        <div className="wrap">
          <h2 className="h2 mb-10">Destinations listed in our profile</h2>
          <dl>
            {regions.map((r) => (
              <div key={r.name} className="reveal grid gap-3 border-t border-line py-7 md:grid-cols-[1fr_2.5fr] md:gap-12">
                <dt className="h3">{r.name}</dt>
                <dd><ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg">{r.places.map((p) => <li key={p.name}>{p.name}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {logistics && <Photo src={logistics} alt="Cargo ready for international transport" sizes="100vw" className="h-72 md:h-96" />}
      <Cta title="Is your destination served today?" text="Tell us the country and port, and we will confirm what we can do." />
    </>
  );
}
