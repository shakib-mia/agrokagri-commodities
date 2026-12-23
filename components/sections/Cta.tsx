import Link from "next/link";
import { site } from "@/lib/company";

export default function Cta({ title = "Tell us the commodity, quantity and destination.", text = "We will reply about availability, specifications and packing for your requirement." }: { title?: string; text?: string }) {
  return (
    <section className="on-dark bg-deep text-white">
      <div className="wrap band grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <h2 className="h2 max-w-2xl">{title}</h2>
          <p className="mt-5 max-w-xl text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/contact" className="btn btn-primary">Request a quote</Link>
          <a href={`mailto:${site.email}`} className="btn border-white/60 hover:bg-white hover:text-ink">Email our team</a>
        </div>
      </div>
    </section>
  );
}
