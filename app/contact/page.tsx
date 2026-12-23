import RfqForm from "@/components/contact/RfqForm";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/lib/company";
import { meta } from "@/lib/seo";

export const metadata = meta("Contact and Request a Quote | AgroKagri Commodities", "Send a B2B enquiry to AgroKagri Commodities in Chittagong, Bangladesh. Office addresses, phone numbers and email.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHero title="Request a quote" intro="Tell us what you need and where it is going." crumb={{ name: "Contact", href: "/contact" }} />
      <div className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <RfqForm />
        <aside className="space-y-10">
          <div className="border-t-4 border-sun pt-5">
            <h2 className="h3">A useful enquiry includes</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              <li>The product and the quantity</li>
              <li>Destination country and port</li>
              <li>Specification and packing needs</li>
              <li>When you need the goods</li>
            </ul>
          </div>
          <address className="space-y-6 break-words not-italic">
            <div><h2 className="font-bold">Corporate office</h2><p>{site.office}</p></div>
            <div><h2 className="font-bold">Registered office</h2><p>{site.registered}</p></div>
            <div><h2 className="font-bold">Telephone</h2>{site.phones.map((p) => <a key={p.href} href={p.href} className="block py-0.5 underline">{p.label}</a>)}</div>
            <div><h2 className="font-bold">Email</h2><a href={`mailto:${site.email}`} className="underline">{site.email}</a></div>
          </address>
        </aside>
      </div>
      <iframe title="Map of the area around the corporate office" loading="lazy" className="block h-96 w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent("Zakir Hossain Road, South Khulshi, Chittagong")}&output=embed`} />
    </>
  );
}
