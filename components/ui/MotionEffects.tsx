"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

let aosInitialized = false;

export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      destroy = () => lenis.destroy();
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    void import("aos").then(({ default: AOS }) => {
      if (cancelled) return;

      document.querySelectorAll<HTMLElement>(".reveal:not([data-aos])").forEach((element) => {
        element.dataset.aos = "fade-up";
      });

      if (!aosInitialized) {
        AOS.init({
          duration: 650,
          easing: "ease-out-cubic",
          once: true,
          offset: 70,
          disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        aosInitialized = true;
      } else {
        AOS.refreshHard();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
