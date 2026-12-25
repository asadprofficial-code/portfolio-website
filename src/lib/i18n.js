import { absoluteUrl } from "@/lib/site";

// Språk och marknader. Svenska ligger i roten, engelska sidor i en mapp per land.
// Lägg till en marknad här så får sidorna rätt lang, hreflang och plats i landsväljaren.
export const MARKETS = [
  { prefix: "", hreflang: "sv-SE", lang: "sv", ogLocale: "sv_SE", label: "Svenska", country: "Sverige", live: true },
  // live: true när marknaden har minst en publicerad sida. Landsväljaren visar bara marknader som är live,
  // och döljs helt så länge bara svenska finns. home är marknadens startsida.
  { prefix: "/en-gb", hreflang: "en-GB", lang: "en-GB", ogLocale: "en_GB", label: "United Kingdom", country: "United Kingdom", live: true, home: "/en-gb", nav: [{ href: "/en-gb/local-seo-services", label: "Local SEO" }, { href: "/en-gb/technical-seo-services", label: "Technical SEO" }, { href: "/en-gb/seo-audit-services", label: "SEO audit" }, { href: "/en-gb/seo-content-writing-services", label: "Content writing" }, { href: "/en-gb/saas-seo-agency", label: "SaaS SEO" }] },
  { prefix: "/en-us", hreflang: "en-US", lang: "en-US", ogLocale: "en_US", label: "United States", country: "United States", live: true, home: "/en-us", nav: [{ href: "/en-us/technical-seo-services", label: "Technical SEO" }, { href: "/en-us/seo-audit-services", label: "SEO audit" }, { href: "/en-us/seo-content-writing-services", label: "Content writing" }, { href: "/en-us/saas-seo-consultant", label: "SaaS SEO" }] },
  { prefix: "/en-ca", hreflang: "en-CA", lang: "en-CA", ogLocale: "en_CA", label: "Canada", country: "Canada", live: true, home: "/en-ca", nav: [{ href: "/en-ca/local-seo-company", label: "Local SEO" }, { href: "/en-ca/technical-seo-agency", label: "Technical SEO" }, { href: "/en-ca/seo-audit-services", label: "SEO audit" }, { href: "/en-ca/seo-content-writing-services", label: "Content writing" }, { href: "/en-ca/saas-seo-consultant", label: "SaaS SEO" }] },
  // Delade engelska guider: ingen landsetikett, så de visas inte i landsväljaren.
  { prefix: "/en", hreflang: "en", lang: "en", ogLocale: "en_US", country: null, live: false, home: "/en", nav: [] },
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
  // Första sidan i gruppen blir x-default, t.ex. ["/en-us/seo-services", "/en-gb/seo-services"].
  ["/en-us/seo-content-writing-services", "/en-gb/seo-content-writing-services", "/en-ca/seo-content-writing-services"],
  ["/en-us/saas-seo-consultant", "/en-gb/saas-seo-agency", "/en-ca/saas-seo-consultant"],
  ["/en-us/technical-seo-services", "/en-gb/technical-seo-services", "/en-ca/technical-seo-agency"],
  ["/en-us/seo-audit-services", "/en-gb/seo-audit-services", "/en-ca/seo-audit-services"],
  ["/en-gb/local-seo-services", "/en-ca/local-seo-company"],
  ["/en-us/services", "/en-gb/services", "/en-ca/services"],
  ["/en-us/privacy-policy", "/en-gb/privacy-policy", "/en-ca/privacy-policy"],
  ["/en-us", "/en-gb", "/en-ca"],
  ["/en-us/about", "/en-gb/about", "/en-ca/about"],
  ["/en-us/contact", "/en-gb/contact", "/en-ca/contact"],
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

