import { absoluteUrl } from "@/lib/site";

// Språk och marknader. Kanada (engelska) ligger i roten, svenska i /sv-se och UK och USA i egna mappar.
// Lägg till en marknad här så får sidorna rätt lang, hreflang och plats i landsväljaren.
export const MARKETS = [
  { prefix: "", hreflang: "en-CA", lang: "en-CA", ogLocale: "en_CA", label: "Canada", country: "Canada", live: true, home: "/", nav: [{ href: "/seo-services-for-small-business", label: "SEO" }, { href: "/small-business-web-design", label: "Web design" }, { href: "/local-seo-company", label: "Local SEO" }, { href: "/technical-seo-agency", label: "Technical SEO" }, { href: "/seo-audit-services", label: "SEO audit" }, { href: "/seo-content-writing-services", label: "Content writing" }, { href: "/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/pricing", label: "Pricing" }, { href: "/our-work", label: "Our work" }, { href: "/guides/seo-checklist", label: "SEO checklist" }, { href: "/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/seo-glossary", label: "SEO glossary" }, { href: "/seo-company-toronto", label: "SEO in Toronto" }, { href: "/seo-agency-calgary", label: "SEO in Calgary" }, { href: "/web-design-toronto", label: "Web design in Toronto" }] },
  { prefix: "/sv-se", hreflang: "sv-SE", lang: "sv", ogLocale: "sv_SE", label: "Svenska", country: "Sverige", live: true, home: "/sv-se" },
  // live: true när marknaden har minst en publicerad sida. Landsväljaren visar bara marknader som är live,
  // och döljs helt så länge bara svenska finns. home är marknadens startsida.
  { prefix: "/en-gb", hreflang: "en-GB", lang: "en-GB", ogLocale: "en_GB", label: "United Kingdom", country: "United Kingdom", live: true, home: "/en-gb", nav: [{ href: "/en-gb/seo-services-for-small-business", label: "SEO" }, { href: "/en-gb/small-business-website-design", label: "Web design" }, { href: "/en-gb/local-seo-services", label: "Local SEO" }, { href: "/en-gb/technical-seo-services", label: "Technical SEO" }, { href: "/en-gb/seo-audit-services", label: "SEO audit" }, { href: "/en-gb/seo-content-writing-services", label: "Content writing" }, { href: "/en-gb/saas-seo-agency", label: "SaaS SEO" }], extra: [{ href: "/en-gb/pricing", label: "Pricing" }, { href: "/en-gb/our-work", label: "Our work" }, { href: "/en-gb/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-gb/guides/how-to-create-a-business-website", label: "How to create a business website" }, { href: "/en-gb/seo-glossary", label: "SEO glossary" }, { href: "/en-gb/seo-agency-leeds", label: "SEO in Leeds" }, { href: "/en-gb/seo-agency-glasgow", label: "SEO in Glasgow" }, { href: "/en-gb/web-design-manchester", label: "Web design in Manchester" }] },
  { prefix: "/en-us", hreflang: "en-US", lang: "en-US", ogLocale: "en_US", label: "United States", country: "United States", live: true, home: "/en-us", nav: [{ href: "/en-us/seo-services-for-small-business", label: "SEO" }, { href: "/en-us/small-business-web-design-services", label: "Web design" }, { href: "/en-us/technical-seo-services", label: "Technical SEO" }, { href: "/en-us/seo-audit-services", label: "SEO audit" }, { href: "/en-us/seo-content-writing-services", label: "Content writing" }, { href: "/en-us/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/en-us/pricing", label: "Pricing" }, { href: "/en-us/our-work", label: "Our work" }, { href: "/en-us/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-us/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/en-us/seo-glossary", label: "SEO glossary" }, { href: "/en-us/seo-company-phoenix", label: "SEO in Phoenix" }, { href: "/en-us/seo-agency-nashville", label: "SEO in Nashville" }, { href: "/en-us/web-design-nashville", label: "Web design in Nashville" }] },
  // Delade engelska guider: ingen landsetikett, så de visas inte i landsväljaren.
  { prefix: "/en", hreflang: "en", lang: "en", ogLocale: "en_US", country: null, live: false, home: "/en", nav: [] },
];

// Prefix som matchar en adress: exakt mappen eller något under den.
const inMarket = (p, m) => m.prefix && (p === m.prefix || p.startsWith(`${m.prefix}/`));

// Marknaden i roten (utan prefix): Kanada.
const ROOT_MARKET = () => MARKETS.find((m) => m.prefix === "");

export function marketFromPath(pathname = "/") {
  const p = pathname.replace(/^\/portfolio-website/, "") || "/";
  return MARKETS.find((m) => inMarket(p, m)) || ROOT_MARKET();
}

// Marknaden för en adress utan basePath: ett prefix, annars Kanada (roten).
const marketOf = (p) => MARKETS.find((m) => inMarket(p, m)) || ROOT_MARKET();

export const isEnglish = (pathname) => marketFromPath(pathname).lang.startsWith("en");

// Sidor med samma syfte på olika marknader. Varje sida i en grupp får hreflang till alla andra i gruppen.
// En sida som inte finns i någon grupp får bara en hreflang till sig själv.
export const HREFLANG_GROUPS = [
  // Första sidan i gruppen blir x-default. Kanada (roten) är huvudsajten och står därför först.
  ["/", "/en-us", "/en-gb", "/sv-se"],
  ["/services", "/en-us/services", "/en-gb/services", "/sv-se/tjanster"],
  ["/seo-services-for-small-business", "/en-us/seo-services-for-small-business", "/en-gb/seo-services-for-small-business", "/sv-se/tjanster/seo"],
  ["/seo-audit-services", "/en-us/seo-audit-services", "/en-gb/seo-audit-services", "/sv-se/tjanster/seo-analys"],
  ["/small-business-web-design", "/en-us/small-business-web-design-services", "/en-gb/small-business-website-design", "/sv-se/tjanster/webbdesign"],
  ["/pricing", "/en-us/pricing", "/en-gb/pricing", "/sv-se/priser"],
  ["/seo-glossary", "/en-us/seo-glossary", "/en-gb/seo-glossary", "/sv-se/ordlista"],
  ["/our-work", "/en-us/our-work", "/en-gb/our-work", "/sv-se/referenser"],
  ["/about", "/en-us/about", "/en-gb/about", "/sv-se/om-oss"],
  ["/contact", "/en-us/contact", "/en-gb/contact", "/sv-se/kontakta-oss"],
  ["/privacy-policy", "/en-us/privacy-policy", "/en-gb/privacy-policy", "/sv-se/integritetspolicy"],
  ["/guides/how-to-build-a-website-for-a-small-business", "/en-us/guides/how-to-build-a-website-for-a-small-business", "/en-gb/guides/how-to-create-a-business-website", "/sv-se/guide/bygga-hemsida-foretag"],
  ["/guides/seo-checklist", "/en-us/guides/seo-checklist", "/en-gb/guides/seo-checklist"],
  ["/seo-content-writing-services", "/en-us/seo-content-writing-services", "/en-gb/seo-content-writing-services"],
  ["/saas-seo-consultant", "/en-us/saas-seo-consultant", "/en-gb/saas-seo-agency"],
  ["/technical-seo-agency", "/en-us/technical-seo-services", "/en-gb/technical-seo-services"],
  ["/local-seo-company", "/en-gb/local-seo-services"],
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

