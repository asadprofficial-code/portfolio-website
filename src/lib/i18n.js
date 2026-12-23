import { absoluteUrl } from "@/lib/site";

// Språk och marknader. Svenska ligger i roten, engelska sidor i en mapp per land.
// Lägg till en marknad här så får sidorna rätt lang, hreflang och plats i landsväljaren.
export const MARKETS = [
  { prefix: "", hreflang: "sv-SE", lang: "sv", ogLocale: "sv_SE", label: "Svenska", country: "Sverige" },
  { prefix: "/en-gb", hreflang: "en-GB", lang: "en-GB", ogLocale: "en_GB", label: "United Kingdom", country: "United Kingdom", home: "/en-gb/shopify-seo-expert" },
  { prefix: "/en-ca", hreflang: "en-CA", lang: "en-CA", ogLocale: "en_CA", label: "Canada", country: "Canada", home: "/en-ca/shopify-seo-services" },
];

export function marketFromPath(pathname = "/") {
  const p = pathname.replace(/^\/portfolio-website/, "");
  return MARKETS.find((m) => m.prefix && (p === m.prefix || p.startsWith(`${m.prefix}/`))) || MARKETS[0];
}

export const isEnglish = (pathname) => marketFromPath(pathname).prefix !== "";

// Sidor med samma syfte på olika marknader. Varje sida i en grupp får hreflang till alla andra i gruppen.
// En sida som inte finns i någon grupp får bara en hreflang till sig själv.
export const HREFLANG_GROUPS = [
  // Exempel när motsvarigheten finns: ["/en-gb/shopify-seo-services", "/en-ca/shopify-seo-services"]
];

// hreflang för en engelsk sida: sig själv, plus sidorna med samma syfte på andra marknader.
export function hreflangFor(path) {
  const group = HREFLANG_GROUPS.find((g) => g.includes(path)) || [path];
  const languages = {};
  for (const p of group) {
    const m = MARKETS.find((x) => x.prefix && p.startsWith(`${x.prefix}/`));
    if (m) languages[m.hreflang] = absoluteUrl(p);
  }
  if (group.length > 1) languages["x-default"] = absoluteUrl(group[0]);
  return languages;
}

