"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/company";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo.svg" alt="" width={62} height={42} priority />
          <span className="text-lg font-bold leading-none tracking-tight">
            AgroKagri<span className="mt-1 block text-xs font-medium text-muted">Commodities</span>
          </span>
        </Link>
        <button type="button" className="p-3 lg:hidden" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <nav id="main-nav" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-b border-line bg-white px-5 pb-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:p-0`}>
          {nav.map((item) => {
            const active = path === item.href || path.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
                className="border-b border-line py-4 text-sm font-semibold underline-offset-[10px] hover:underline aria-[current=page]:underline decoration-leaf decoration-[3px] lg:border-0 lg:py-2">
                {item.label}
              </Link>
            );
          })}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-4 text-sm lg:mt-0">Request a quote</Link>
          <a href={`mailto:${site.email}`} className="mt-4 py-2 text-sm text-muted lg:hidden">{site.email}</a>
        </nav>
      </div>
    </header>
  );
}
