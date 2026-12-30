"use client";

import { usePathname } from "next/navigation";
import { marketFromPath } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";

// Sidhuvud för de engelska sidorna, byggt som det svenska: fyra länkar och Contact us i toppen,
// resten (alla tjänster, priser, guider och städer) i burgermenyn.
export default function EnHeader() {
  const m = marketFromPath(usePathname());
  const home = m.home || "/";
  const nav = m.nav || [];
  const findNav = (label) => nav.find((n) => n.label === label);
  if (m.prefix === "/en") {
    return <SiteHeader home={home} top={[]} contact={{ href: `${home}#contact`, label: "Contact us" }} groups={[]} labels={{ open: "Open menu", close: "Close menu", main: "Main menu", full: "Full menu", menu: "Menu" }} />;
  }
  const top = [findNav("SEO"), findNav("Web design"), { href: `${m.prefix}/our-work`, label: "Our work" }, { href: `${m.prefix}/about`, label: "About us" }].filter(Boolean);
  const groups = [
    { title: "Services", items: [{ href: `${m.prefix}/services`, label: "All services" }, ...nav] },
    { title: "Pricing, guides and cities", items: (m.extra || []).filter((n) => n.label !== "Our work") },
    { title: "Company", items: [{ href: `${m.prefix}/our-work`, label: "Our work" }, { href: `${m.prefix}/about`, label: "About us" }, { href: `${m.prefix}/team`, label: "Our team" }, { href: `${m.prefix}/asad-amin`, label: "Asad Amin" }, { href: `${m.prefix}/aqsa`, label: "Aqsa" }, { href: `${m.prefix}/contact`, label: "Contact us" }, { href: `${m.prefix}/privacy-policy`, label: "Privacy policy" }] },
  ];
  return (
    <SiteHeader
      home={home}
      top={top}
      contact={{ href: `${m.prefix}/contact`, label: "Contact us" }}
      groups={groups}
      labels={{ open: "Open menu", close: "Close menu", main: "Main menu", full: "Full menu", menu: "Menu" }}
    />
  );
}
