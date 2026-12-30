import { absoluteUrl } from "@/lib/site";
import { ARTICLE_MENU } from "@/data/articleMenu";
import { isLive } from "@/lib/publish";

// Språk och marknader. Roten är en engelsk sajt för hela världen; Sverige, UK, USA och Kanada har egna mappar.
// Lägg till en marknad här så får sidorna rätt lang, hreflang och plats i landsväljaren.
export const MARKETS = [
  { prefix: "", hreflang: "en", lang: "en", ogLocale: "en_US", label: "Worldwide", country: "Worldwide", live: true, home: "/", nav: [{ href: "/seo-services-for-small-business", label: "SEO" }, { href: "/ai-seo-services", label: "AI SEO" }, { href: "/small-business-web-design", label: "Web design" }, { href: "/local-seo-services", label: "Local SEO" }, { href: "/technical-seo-services", label: "Technical SEO" }, { href: "/seo-audit-services", label: "SEO audit" }, { href: "/seo-content-writing-services", label: "Content writing" }, { href: "/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/pricing", label: "Pricing" }, { href: "/answer-engine-optimization-services", label: "AEO services" }, { href: "/generative-engine-optimization-services", label: "GEO services" }, { href: "/our-work", label: "Our work" }, { href: "/guides/seo-checklist", label: "SEO checklist" }, { href: "/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/seo-glossary", label: "SEO glossary" }] },
  { prefix: "/sv-se", hreflang: "sv-SE", lang: "sv", ogLocale: "sv_SE", label: "Svenska", country: "Sverige", live: true, home: "/sv-se" },
  // live: true när marknaden har minst en publicerad sida. Landsväljaren visar bara marknader som är live,
  // och döljs helt så länge bara svenska finns. home är marknadens startsida.
  { prefix: "/en-gb", hreflang: "en-GB", lang: "en-GB", ogLocale: "en_GB", label: "United Kingdom", country: "United Kingdom", live: true, home: "/en-gb", nav: [{ href: "/en-gb/seo-services-for-small-business", label: "SEO" }, { href: "/en-gb/ai-seo-agency", label: "AI SEO" }, { href: "/en-gb/small-business-website-design", label: "Web design" }, { href: "/en-gb/local-seo-services", label: "Local SEO" }, { href: "/en-gb/technical-seo-services", label: "Technical SEO" }, { href: "/en-gb/seo-audit-services", label: "SEO audit" }, { href: "/en-gb/seo-content-writing-services", label: "Content writing" }, { href: "/en-gb/saas-seo-agency", label: "SaaS SEO" }], extra: [{ href: "/en-gb/pricing", label: "Pricing" }, { href: "/en-gb/answer-engine-optimisation-services", label: "AEO services" }, { href: "/en-gb/generative-engine-optimisation-agency", label: "GEO services" }, { href: "/en-gb/our-work", label: "Our work" }, { href: "/en-gb/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-gb/guides/how-to-create-a-business-website", label: "How to create a business website" }, { href: "/en-gb/seo-glossary", label: "SEO glossary" }, { href: "/en-gb/seo-agency-leeds", label: "SEO in Leeds" }, { href: "/en-gb/seo-agency-glasgow", label: "SEO in Glasgow" }, { href: "/en-gb/web-design-manchester", label: "Web design in Manchester" }] },
  { prefix: "/en-us", hreflang: "en-US", lang: "en-US", ogLocale: "en_US", label: "United States", country: "United States", live: true, home: "/en-us", nav: [{ href: "/en-us/seo-services-for-small-business", label: "SEO" }, { href: "/en-us/ai-seo-services", label: "AI SEO" }, { href: "/en-us/small-business-web-design-services", label: "Web design" }, { href: "/en-us/technical-seo-services", label: "Technical SEO" }, { href: "/en-us/seo-audit-services", label: "SEO audit" }, { href: "/en-us/seo-content-writing-services", label: "Content writing" }, { href: "/en-us/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/en-us/pricing", label: "Pricing" }, { href: "/en-us/aeo-services", label: "AEO services" }, { href: "/en-us/generative-engine-optimization-services", label: "GEO services" }, { href: "/en-us/our-work", label: "Our work" }, { href: "/en-us/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-us/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/en-us/seo-glossary", label: "SEO glossary" }, { href: "/en-us/seo-company-phoenix", label: "SEO in Phoenix" }, { href: "/en-us/seo-agency-nashville", label: "SEO in Nashville" }, { href: "/en-us/web-design-nashville", label: "Web design in Nashville" }] },
  { prefix: "/en-ca", hreflang: "en-CA", lang: "en-CA", ogLocale: "en_CA", label: "Canada", country: "Canada", live: true, home: "/en-ca", nav: [{ href: "/en-ca/seo-services-for-small-business", label: "SEO" }, { href: "/en-ca/ai-seo-agency", label: "AI SEO" }, { href: "/en-ca/small-business-web-design", label: "Web design" }, { href: "/en-ca/local-seo-company", label: "Local SEO" }, { href: "/en-ca/technical-seo-agency", label: "Technical SEO" }, { href: "/en-ca/seo-audit-services", label: "SEO audit" }, { href: "/en-ca/seo-content-writing-services", label: "Content writing" }, { href: "/en-ca/saas-seo-consultant", label: "SaaS SEO" }], extra: [{ href: "/en-ca/pricing", label: "Pricing" }, { href: "/en-ca/generative-engine-optimization-services", label: "GEO services" }, { href: "/en-ca/our-work", label: "Our work" }, { href: "/en-ca/guides/seo-checklist", label: "SEO checklist" }, { href: "/en-ca/guides/how-to-build-a-website-for-a-small-business", label: "How to build a small business website" }, { href: "/en-ca/seo-glossary", label: "SEO glossary" }, { href: "/en-ca/seo-company-toronto", label: "SEO in Toronto" }, { href: "/en-ca/seo-agency-calgary", label: "SEO in Calgary" }, { href: "/en-ca/web-design-toronto", label: "Web design in Toronto" }] },
];

// Artiklar som är publicerade läggs till i marknadens extra-lista (meny och sidfot).
for (const m of MARKETS) {
  if (!m.prefix || !m.extra) continue;
  const items = ARTICLE_MENU.filter((a) => isLive(a) && a.path.startsWith(`${m.prefix}/`)).map((a) => ({ href: a.path, label: a.label }));
  m.extra = [...m.extra, ...items];
}

// Prefix som matchar en adress: exakt mappen eller något under den.
const inMarket = (p, m) => m.prefix && (p === m.prefix || p.startsWith(`${m.prefix}/`));

// Marknaden i roten (utan prefix): engelska för hela världen.
const ROOT_MARKET = () => MARKETS.find((m) => m.prefix === "");

export function marketFromPath(pathname = "/") {
  const p = pathname.replace(/^\/portfolio-website/, "") || "/";
  return MARKETS.find((m) => inMarket(p, m)) || ROOT_MARKET();
}

// Marknaden för en adress utan basePath: ett prefix, annars roten.
const marketOf = (p) => MARKETS.find((m) => inMarket(p, m)) || ROOT_MARKET();

export const isEnglish = (pathname) => marketFromPath(pathname).lang.startsWith("en");

// Sidor med samma syfte på olika marknader. Varje sida i en grupp får hreflang till alla andra i gruppen.
// En sida som inte finns i någon grupp får bara en hreflang till sig själv.
export const HREFLANG_GROUPS = [
  // Första sidan i gruppen blir x-default: den engelska sidan för hela världen i roten.
  ["/", "/en-us", "/en-gb", "/en-ca", "/sv-se"],
  ["/services", "/en-us/services", "/en-gb/services", "/en-ca/services", "/sv-se/tjanster"],
  ["/seo-services-for-small-business", "/en-us/seo-services-for-small-business", "/en-gb/seo-services-for-small-business", "/en-ca/seo-services-for-small-business", "/sv-se/tjanster/seo"],
  ["/seo-audit-services", "/en-us/seo-audit-services", "/en-gb/seo-audit-services", "/en-ca/seo-audit-services", "/sv-se/tjanster/seo-analys"],
  ["/small-business-web-design", "/en-us/small-business-web-design-services", "/en-gb/small-business-website-design", "/en-ca/small-business-web-design", "/sv-se/tjanster/webbdesign"],
  ["/pricing", "/en-us/pricing", "/en-gb/pricing", "/en-ca/pricing", "/sv-se/priser"],
  ["/seo-glossary", "/en-us/seo-glossary", "/en-gb/seo-glossary", "/en-ca/seo-glossary", "/sv-se/ordlista"],
  ["/our-work", "/en-us/our-work", "/en-gb/our-work", "/en-ca/our-work", "/sv-se/referenser"],
  ["/about", "/en-us/about", "/en-gb/about", "/en-ca/about", "/sv-se/om-oss"],
  ["/team", "/en-us/team", "/en-gb/team", "/en-ca/team"],
  ["/contact", "/en-us/contact", "/en-gb/contact", "/en-ca/contact", "/sv-se/kontakta-oss"],
  ["/privacy-policy", "/en-us/privacy-policy", "/en-gb/privacy-policy", "/en-ca/privacy-policy", "/sv-se/integritetspolicy"],
  ["/guides/how-to-build-a-website-for-a-small-business", "/en-us/guides/how-to-build-a-website-for-a-small-business", "/en-gb/guides/how-to-create-a-business-website", "/en-ca/guides/how-to-build-a-website-for-a-small-business", "/sv-se/guide/bygga-hemsida-foretag"],
  ["/guides/seo-checklist", "/en-us/guides/seo-checklist", "/en-gb/guides/seo-checklist", "/en-ca/guides/seo-checklist"],
  ["/seo-content-writing-services", "/en-us/seo-content-writing-services", "/en-gb/seo-content-writing-services", "/en-ca/seo-content-writing-services"],
  ["/saas-seo-consultant", "/en-us/saas-seo-consultant", "/en-gb/saas-seo-agency", "/en-ca/saas-seo-consultant"],
  ["/technical-seo-services", "/en-us/technical-seo-services", "/en-gb/technical-seo-services", "/en-ca/technical-seo-agency"],
  ["/local-seo-services", "/en-gb/local-seo-services", "/en-ca/local-seo-company"],
  // AI SEO hub, AEO and GEO pages (src/data/aiSearch.js, AI_PATHS), with the Swedish versions. Written out here so the
  // header (a client component) does not pull the page texts into the browser bundle.
  ["/ai-seo-services", "/en-us/ai-seo-services", "/en-gb/ai-seo-agency", "/en-ca/ai-seo-agency", "/sv-se/tjanster/ai-seo"],
  ["/answer-engine-optimization-services", "/en-us/aeo-services", "/en-gb/answer-engine-optimisation-services", "/sv-se/tjanster/aeo"],
  ["/generative-engine-optimization-services", "/en-us/generative-engine-optimization-services", "/en-gb/generative-engine-optimisation-agency", "/en-ca/generative-engine-optimization-services", "/sv-se/tjanster/geo"],
  // Profile pages for the two owners (src/data/people.js, PERSON_PATHS). No Swedish versions, by design.
  ["/asad-amin", "/en-us/asad-amin", "/en-gb/asad-amin", "/en-ca/asad-amin"],
  ["/aqsa", "/en-us/aqsa", "/en-gb/aqsa", "/en-ca/aqsa"],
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

