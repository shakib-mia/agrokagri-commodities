import "@fontsource-variable/montserrat";
import "aos/dist/aos.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MotionEffects from "@/components/ui/MotionEffects";
import { site } from "@/lib/company";
import { jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  icons: { icon: "/favicon.ico" },
};

const ld = [
  { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo.svg`, email: site.email, telephone: "+880312853561", sameAs: [site.facebook],
    address: { "@type": "PostalAddress", streetAddress: "2/A, Sanmar RL Parkview, 25/35 Zakir Hossain Road, South Khulshi", addressLocality: "Chittagong", postalCode: "4000", addressCountry: "BD" } },
  { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-sun focus:px-4 focus:py-3 focus:font-semibold">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <MotionEffects />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      </body>
    </html>
  );
}
