"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { marketFromPath } from "@/lib/i18n";
import CountrySwitcher from "@/components/CountrySwitcher";

// Sidfot för de engelska sidorna.
export default function EnFooter() {
  const m = marketFromPath(usePathname());
  return (
    <footer className="bg-[#081C2D] text-white">
      <div className="container-site grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold">{SITE.name}<span className="text-[#3FBF8F]">.</span></p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            SEO and web development for businesses. We work remotely and reply within one working day.
          </p>
        </div>
        {m.home && m.home !== "/en" && (
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Pages</p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {[{ href: `${m.prefix}/services`, label: "All services" }, ...(m.nav || []), { href: `${m.prefix}/about`, label: "About us" }, { href: `${m.prefix}/team`, label: "Our team" }, { href: `${m.prefix}/asad-amin`, label: "Asad Amin, founder" }, { href: `${m.prefix}/aqsa`, label: "Aqsa, co-founder" }, { href: `${m.prefix}/contact`, label: "Contact us" }, { href: `${m.prefix}/privacy-policy`, label: "Privacy policy" }].map((n) => (
                <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
        )}
        {m.extra?.length > 0 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Guides and cities</p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {m.extra.map((n) => (
                <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="hover:text-white" href={SITE.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="container-site border-t border-white/10 py-6">
        <CountrySwitcher current={m.prefix} label="Country" />
      </div>
    </footer>
  );
}
