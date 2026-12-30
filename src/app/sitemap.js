import { SERVICES } from "@/data/services";
import { CITY_PAGES } from "@/data/cities";
import { GUIDES } from "@/data/guides";
import { EN_PAGES } from "@/data/en";
import { EN_GUIDES } from "@/data/enGuides";
import { TEAM_PAGES } from "@/data/team";
import { hreflangFor } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  const routes = [
    { path: "/sv-se", priority: 0.9 },
    { path: "/sv-se/tjanster", priority: 0.9 },
    ...SERVICES.map((s) => ({ path: `/sv-se/tjanster/${s.slug}`, priority: 0.8 })),
    ...CITY_PAGES.map((c) => ({ path: c.path, priority: 0.7 })),
    ...GUIDES.map((g) => ({ path: `/sv-se/guide/${g.slug}`, priority: 0.6 })),
    { path: "/sv-se/priser", priority: 0.6 },
    { path: "/sv-se/ordlista", priority: 0.4 },
    { path: "/sv-se/referenser", priority: 0.6 },
    { path: "/sv-se/om-oss", priority: 0.5 },
    { path: "/sv-se/kontakta-oss", priority: 0.7 },
    { path: "/sv-se/integritetspolicy", priority: 0.2 },
  ];
  const sv = routes.map((r) => ({ url: absoluteUrl(r.path), lastModified: now, changeFrequency: "monthly", priority: r.priority, alternates: { languages: hreflangFor(r.path) } }));
  const en = [...EN_PAGES, ...EN_GUIDES, ...TEAM_PAGES].map((p) => ({
    url: absoluteUrl(p.path), lastModified: now, changeFrequency: "monthly", priority: p.path === "/" ? 1.0 : 0.8,
    alternates: { languages: hreflangFor(p.path) },
  }));
  return [...sv, ...en];
}
