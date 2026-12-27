"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

// Gemensamt sidhuvud för alla länder: några länkar och kontaktknappen i toppen,
// och en burgermeny på alla skärmar med resten av sidorna i grupper.
export default function SiteHeader({ home, top, contact, groups, labels }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href) => pathname === href || pathname === `${href}/`;
  const close = () => setOpen(false);
  const shown = groups.filter((g) => g.items.length > 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkCls = "block py-2 text-base font-medium text-white/80 hover:text-white";

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#110d1f]/95 text-white backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between">
        <Link href={home} className="text-xl font-extrabold tracking-tight text-white" onClick={close}>
          {SITE.name}<span className="text-[#a78bfa]">.</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <nav aria-label={labels.main} className="hidden items-center gap-8 md:flex">
            {top.map((n) => (
              <Link key={n.href} href={n.href} className={`text-[15px] font-medium hover:text-white ${isActive(n.href) ? "text-white" : "text-white/70"}`}>
                {n.label}
              </Link>
            ))}
            <Link href={contact.href} className="btn !px-5 !py-2.5 bg-white text-brand hover:bg-brand-light">{contact.label}</Link>
          </nav>
          {(shown.length > 0 || top.length > 0) && (
            <button
              type="button"
              className="rounded-lg p-2 hover:bg-white/10"
              aria-label={open ? labels.close : labels.open}
              aria-expanded={open}
              aria-controls="site-full-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="block h-0.5 w-6 bg-white" />
              <span className="mt-1.5 block h-0.5 w-6 bg-white" />
              <span className="mt-1.5 block h-0.5 w-6 bg-white" />
            </button>
          )}
        </div>
      </div>

      {open && (
        <nav id="site-full-menu" aria-label={labels.full} className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#110d1f]">
          <div className="container-site grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="md:hidden">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">{labels.menu}</p>
              <ul className="mt-3 space-y-1">
                {[...top, contact].map((n) => (
                  <li key={n.href}><Link href={n.href} className={linkCls} onClick={close}>{n.label}</Link></li>
                ))}
              </ul>
            </div>
            {shown.map((g) => (
              <div key={g.title}>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">{g.title}</p>
                <ul className="mt-3 space-y-1">
                  {g.items.map((n) => (
                    <li key={n.href}><Link href={n.href} className={linkCls} onClick={close}>{n.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
