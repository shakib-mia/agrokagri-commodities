import Cta from "@/components/sections/Cta";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import { commitments } from "@/lib/company";
import { image } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("Quality and Trade Commitments | AgroKagri Commodities", "The six commitments of AgroKagri Commodities on purity, quality, hygiene, packing, pricing and delivery.", "/quality-assurance");

export default function Quality() {
  const packing = image("packing");
  return (
    <>
      <PageHero title="Quality and trade commitments" intro="The principles our company profile sets out for how we source, handle, pack and deliver." crumb={{ name: "Quality assurance", href: "/quality-assurance" }} />
      {packing && <Photo src={packing} alt="Produce being packed" sizes="100vw" priority className="h-72 md:h-[26rem]" />}
      <div>
        {commitments.map((c, i) => (
          <section key={c.title} className={i % 2 ? "bg-paper" : ""}>
            <div className="wrap reveal grid gap-4 py-12 md:grid-cols-2 md:gap-16 md:py-20">
              <h2 className="h1 border-l-[6px] border-leaf pl-6 lg:text-5xl">{c.title}</h2>
              <p className="self-center text-xl">{c.text}</p>
            </div>
          </section>
        ))}
      </div>
      <section className="border-t border-line py-10">
        <p className="wrap text-muted">These are company commitments, not third-party certifications. If your market needs specific documents or testing, say so in your enquiry.</p>
      </section>
      <Cta title="Have a specification to meet?" text="Send it with your enquiry and we will tell you whether we can supply to it." />
    </>
  );
}
