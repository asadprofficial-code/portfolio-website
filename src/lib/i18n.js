import { absoluteUrl } from "@/lib/site";

// Språk och marknader. Svenska ligger i roten, engelska sidor i en mapp per land.
// Lägg till en marknad här så får sidorna rätt lang, hreflang och plats i landsväljaren.
export const MARKETS = [
  { prefix: "", hreflang: "sv-SE", lang: "sv", ogLocale: "sv_SE", label: "Svenska", country: "Sverige" },
  { prefix: "/en-gb", hreflang: "en-GB", lang: "en-GB", ogLocale: "en_GB", label: "United Kingdom", country: "United Kingdom", home: "/en-gb",
    nav: [{ href: "/en-gb", label: "Shopify SEO agency" }, { href: "/en-gb/shopify-seo-expert", label: "Shopify SEO expert" }] },
  { prefix: "/en-us", hreflang: "en-US", lang: "en-US", ogLocale: "en_US", label: "United States", country: "United States", home: "/en-us",
    nav: [{ href: "/en-us", label: "Shopify SEO agency" }] },
  { prefix: "/en-ca", hreflang: "en-CA", lang: "en-CA", ogLocale: "en_CA", label: "Canada", country: "Canada", home: "/en-ca/shopify-seo-services",
    nav: [{ href: "/en-ca/shopify-seo-services", label: "Shopify SEO services" }] },
  // Delade engelska guider: ingen landsetikett, så de visas inte i landsväljaren.
  { prefix: "/en", hreflang: "en", lang: "en", ogLocale: "en_US", country: null, home: "/en-us",
    nav: [{ href: "/en-gb", label: "UK" }, { href: "/en-us", label: "US" }, { href: "/en-ca/shopify-seo-services", label: "Canada" }] },
];

// Prefix som matchar en adress: exakt mappen eller något under den.
const inMarket = (p, m) => m.prefix && (p === m.prefix || p.startsWith(`${m.prefix}/`));

export function marketFromPath(pathname = "/") {
  const p = pathname.replace(/^\/portfolio-website/, "");
  return MARKETS.find((m) => inMarket(p, m)) || MARKETS[0];
}

export const isEnglish = (pathname) => marketFromPath(pathname).prefix !== "";

// Sidor med samma syfte på olika marknader. Varje sida i en grupp får hreflang till alla andra i gruppen.
// En sida som inte finns i någon grupp får bara en hreflang till sig själv.
export const HREFLANG_GROUPS = [
  // Första sidan i gruppen blir x-default.
  ["/en-us", "/en-gb"],
];

// hreflang för en engelsk sida: sig själv, plus sidorna med samma syfte på andra marknader.
export function hreflangFor(path) {
  const group = HREFLANG_GROUPS.find((g) => g.includes(path)) || [path];
  const languages = {};
  for (const p of group) {
    const m = MARKETS.find((x) => inMarket(p, x));
    if (m) languages[m.hreflang] = absoluteUrl(p);
  }
  // En delad guide (hreflang "en") är även x-default.
  if (group.length > 1 || languages.en) languages["x-default"] = absoluteUrl(group[0]);
  return languages;
}

