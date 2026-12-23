"use client";

import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { marketFromPath } from "@/lib/i18n";
import CountrySwitcher from "@/components/CountrySwitcher";

// Sidfot för de engelska sidorna.
export default function EnFooter() {
  const m = marketFromPath(usePathname());
  return (
    <footer className="bg-[#110d1f] text-white">
      <div className="container-site grid gap-10 py-16 sm:grid-cols-2">
        <div>
          <p className="text-xl font-extrabold">{SITE.name}<span className="text-[#a78bfa]">.</span></p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            Shopify SEO for online stores in the UK, the US and Canada. We work remotely and reply within one working day.
          </p>
        </div>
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
