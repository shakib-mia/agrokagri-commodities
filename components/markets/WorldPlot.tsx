import { land } from "@/lib/land";
import { origin, regions } from "@/lib/markets";

const xy = ([lon, lat]: [number, number]) => ({ cx: (lon + 180) * (1000 / 360), cy: (75 - lat) * (1000 / 360) });

/** Plain coordinate plot: positions only, with no routes or volumes implied. */
export default function WorldPlot() {
  const home = xy(origin);
  return (
    <figure>
      <svg viewBox="0 0 1000 355" role="img" aria-label="Positions of the profile’s destination countries relative to Bangladesh. Each destination is also listed by region." className="w-full">
        <path d={land} fill="currentColor" fillOpacity="0.16" />
        {regions.flatMap((r) => r.places).map((p) => p.at && <circle key={p.name} {...xy(p.at)} r="3.6" fill="currentColor"><title>{p.name}</title></circle>)}
        <circle {...home} r="9" fill="none" stroke="#fbb925" strokeWidth="2" />
        <circle {...home} r="4" fill="#fbb925" />
      </svg>
      <figcaption className="mt-4 text-sm opacity-75">Ringed point: Bangladesh. Dots: destinations listed in our company profile, shown for geography only.</figcaption>
    </figure>
  );
}
