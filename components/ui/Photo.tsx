import Image from "next/image";

export default function Photo({ src, alt, className = "", sizes = "(max-width: 1024px) 100vw, 50vw", priority = false }: {
  src: string; alt: string; className?: string; sizes?: string; priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-paper ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
