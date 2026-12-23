"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { marketFromPath } from "@/lib/i18n";

// Sidhuvud för de engelska sidorna. Länkarna går till landets egen sida.
export default function EnHeader() {
  const m = marketFromPath(usePathname());
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#110d1f]/95 text-white backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between">
        <Link href={m.home || "/"} className="text-xl font-extrabold tracking-tight text-white">
          {SITE.name}<span className="text-[#a78bfa]">.</span>
        </Link>
        <nav aria-label="Main menu" className="flex items-center gap-6">
          {(m.nav || []).map((n) => (
            <Link key={n.href} href={n.href} className="hidden text-[15px] font-medium text-white/70 hover:text-white sm:inline">{n.label}</Link>
          ))}
          <Link href="/en/guides/shopify-seo-checklist" className="hidden text-[15px] font-medium text-white/70 hover:text-white md:inline">Guides</Link>
          <a href={m.prefix === "/en" ? `${m.home}#contact` : "#contact"} className="btn !px-5 !py-2.5 bg-white text-brand hover:bg-brand-light">Contact us</a>
        </nav>
      </div>
    </header>
  );
}
