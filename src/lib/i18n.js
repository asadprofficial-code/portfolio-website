import { absoluteUrl } from "@/lib/site";

// Språk och marknader. Svenska ligger i roten, engelska sidor i en mapp per land.
// Lägg till en marknad här så får sidorna rätt lang, hreflang och plats i landsväljaren.
export const MARKETS = [
  { prefix: "", hreflang: "sv-SE", lang: "sv", ogLocale: "sv_SE", label: "Svenska", country: "Sverige", live: true },
  // live: true när marknaden har minst en publicerad sida. Landsväljaren visar bara marknader som är live,
  // och döljs helt så länge bara svenska finns. home är marknadens startsida.
  { prefix: "/en-gb", hreflang: "en-GB", lang: "en-GB", ogLocale: "en_GB", label: "United Kingdom", country: "United Kingdom", live: true, home: "/en-gb", nav: [{ href: "/en-gb/seo-services-for-small-business", label: "SEO" }, { href: "/en-gb/small-business-website-design", label: "Web design" }, { href: "/en-gb/local-seo-services", label: "Local SEO" }, { href: "/en-gb/technical-seo-services", label: "Technical SEO" }, { href: "/en-gb/seo-audit-services", label: "SEO audit" }, { href: "/en-gb/seo-content-writing-services", label: "Content writing" }, { href: "/en-gb/saas-seo-agency", label: "SaaS SEO" }], extra: [{ href: "/en-gb/pricing", label: "Pricing" }, { href: "/en-gb/our-work", label: "Our work" }, { href: "/en-gb/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-gb/guides/how-to-create-a-business-website", label: "How to create a business website" }, { href: "/en-gb/seo-glossary", label: "SEO glossary" }, { href: "/en-gb/seo-agency-leeds", label: "SEO in Leeds" }, { href: "/en-gb/seo-agency-glasgow", label: "SEO in Glasgow" }, { href: "/en-gb/web-design-manchester", label: "Web design in Manchester" }] },
  { prefix: "/en-us", hreflang: "en-US", lang: "en-US", ogLocale: "en_US", label: "United States", country: "United States", live: true, home: "/en-us", nav: [{ href: "/en-us/seo-services-for-small-business", label: "SEO" }, { href: "/en-us/small-business-web-design-services", label: "Web design" }, { href: "/en-us/technical-seo-services", label: "Technical SEO" }, { href: "/en-us/seo-audit-services", label: "SEO audit" }, { href: "/en-us/seo-content-writing-services", label: "Content writing" }, { href: "/en-us/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/en-us/pricing", label: "Pricing" }, { href: "/en-us/our-work", label: "Our work" }, { href: "/en-us/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-us/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/en-us/seo-glossary", label: "SEO glossary" }, { href: "/en-us/seo-company-phoenix", label: "SEO in Phoenix" }, { href: "/en-us/seo-agency-nashville", label: "SEO in Nashville" }, { href: "/en-us/web-design-nashville", label: "Web design in Nashville" }] },
  { prefix: "/en-ca", hreflang: "en-CA", lang: "en-CA", ogLocale: "en_CA", label: "Canada", country: "Canada", live: true, home: "/en-ca", nav: [{ href: "/en-ca/seo-services-for-small-business", label: "SEO" }, { href: "/en-ca/small-business-web-design", label: "Web design" }, { href: "/en-ca/local-seo-company", label: "Local SEO" }, { href: "/en-ca/technical-seo-agency", label: "Technical SEO" }, { href: "/en-ca/seo-audit-services", label: "SEO audit" }, { href: "/en-ca/seo-content-writing-services", label: "Content writing" }, { href: "/en-ca/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/en-ca/pricing", label: "Pricing" }, { href: "/en-ca/our-work", label: "Our work" }, { href: "/en-ca/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-ca/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/en-ca/seo-glossary", label: "SEO glossary" }, { href: "/en-ca/seo-company-toronto", label: "SEO in Toronto" }, { href: "/en-ca/seo-agency-calgary", label: "SEO in Calgary" }, { href: "/en-ca/web-design-toronto", label: "Web design in Toronto" }] },
  // Delade engelska guider: ingen landsetikett, så de visas inte i landsväljaren.
  { prefix: "/en", hreflang: "en", lang: "en", ogLocale: "en_US", country: null, live: false, home: "/en", nav: [] },
];

// Prefix som matchar en adress: exakt mappen eller något under den.
const inMarket = (p, m) => m.prefix && (p === m.prefix || p.startsWith(`${m.prefix}/`));

export function marketFromPath(pathname = "/") {
  const p = pathname.replace(/^\/portfolio-website/, "");
  return MARKETS.find((m) => inMarket(p, m)) || MARKETS[0];
}

// Marknaden för en adress utan basePath: ett engelskt prefix, annars svenska (roten).
const marketOf = (p) => MARKETS.find((m) => inMarket(p, m)) || MARKETS[0];

export const isEnglish = (pathname) => marketFromPath(pathname).prefix !== "";

// Sidor med samma syfte på olika marknader. Varje sida i en grupp får hreflang till alla andra i gruppen.
// En sida som inte finns i någon grupp får bara en hreflang till sig själv.
export const HREFLANG_GROUPS = [
  // Första sidan i gruppen blir x-default. Svenska (roten) är huvudsajten och står därför först.
  ["/", "/en-us", "/en-gb", "/en-ca"],
  ["/tjanster", "/en-us/services", "/en-gb/services", "/en-ca/services"],
  ["/tjanster/seo", "/en-us/seo-services-for-small-business", "/en-gb/seo-services-for-small-business", "/en-ca/seo-services-for-small-business"],
  ["/tjanster/seo-analys", "/en-us/seo-audit-services", "/en-gb/seo-audit-services", "/en-ca/seo-audit-services"],
  ["/tjanster/webbdesign", "/en-us/small-business-web-design-services", "/en-gb/small-business-website-design", "/en-ca/small-business-web-design"],
  ["/priser", "/en-us/pricing", "/en-gb/pricing", "/en-ca/pricing"],
  ["/ordlista", "/en-us/seo-glossary", "/en-gb/seo-glossary", "/en-ca/seo-glossary"],
  ["/referenser", "/en-us/our-work", "/en-gb/our-work", "/en-ca/our-work"],
  ["/om-oss", "/en-us/about", "/en-gb/about", "/en-ca/about"],
  ["/kontakta-oss", "/en-us/contact", "/en-gb/contact", "/en-ca/contact"],
  ["/integritetspolicy", "/en-us/privacy-policy", "/en-gb/privacy-policy", "/en-ca/privacy-policy"],
  ["/guide/bygga-hemsida-foretag", "/en-us/guides/how-to-build-a-website-for-a-small-business", "/en-gb/guides/how-to-create-a-business-website", "/en-ca/guides/how-to-build-a-website-for-a-small-business"],
  ["/en-us/guides/seo-checklist", "/en-gb/guides/seo-checklist", "/en-ca/guides/seo-checklist"],
  ["/en-us/seo-content-writing-services", "/en-gb/seo-content-writing-services", "/en-ca/seo-content-writing-services"],
  ["/en-us/saas-seo-consultant", "/en-gb/saas-seo-agency", "/en-ca/saas-seo-consultant"],
  ["/en-us/technical-seo-services", "/en-gb/technical-seo-services", "/en-ca/technical-seo-agency"],
  ["/en-gb/local-seo-services", "/en-ca/local-seo-company"],
];

// hreflang för en sida (svensk eller engelsk): sig själv, plus sidorna med samma syfte på andra marknader.
export function hreflangFor(path) {
  const group = HREFLANG_GROUPS.find((g) => g.includes(path)) || [path];
  const languages = {};
  for (const p of group) {
    languages[marketOf(p).hreflang] = absoluteUrl(p);
  }
  // En delad guide (hreflang "en") är även x-default.
  if (group.length > 1 || languages.en) languages["x-default"] = absoluteUrl(group[0]);
  return languages;
}

