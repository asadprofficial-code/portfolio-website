// Personal profile pages for the two owners, Asad Amin and Aqsa (DRAFT, 30 Dec 2026).
// Goal: one clear "entity home" per person, so Google and AI tools connect the name with SEO, AEO and GEO work.
// Markets: worldwide root, US, UK and Canada. NOT Sweden (Asad, 30 Dec 2026: these pages must not target Sweden).
// Research: seo/ai-search-profiles/05, 06 and 07-personal-name-ranking-2026-12-30.md.
// Rules: only facts that are already on the site or on Asad's own profiles. No years, client counts, awards or
// "best/No. 1" claims. sameAs only to profiles that exist. Aqsa has no confirmed public profile yet.
import { SITE } from "../lib/site.js";
import { PLANS } from "./pricing.js";
import { AI_PATHS } from "./aiSearch.js";

const UPDATED = "30 December 2026";
const UPDATED_ISO = "2026-12-30";

const MK = {
  root: { prefix: "", hreflang: "en", ogLocale: "en_US", country: null, cur: "your currency", for: "businesses worldwide", reach: "Works remotely with businesses in any country, with meetings by video call." },
  us: { prefix: "/en-us", hreflang: "en-US", ogLocale: "en_US", country: "United States", cur: "USD", for: "US businesses", reach: "Works remotely with businesses in every US state, with meetings by video call." },
  gb: { prefix: "/en-gb", hreflang: "en-GB", ogLocale: "en_GB", country: "United Kingdom", cur: "GBP", for: "UK businesses", reach: "Works remotely with businesses across England, Scotland, Wales and Northern Ireland, with meetings by video call." },
  ca: { prefix: "/en-ca", hreflang: "en-CA", ogLocale: "en_CA", country: "Canada", cur: "CAD", for: "Canadian businesses", reach: "Works remotely with businesses in every Canadian province and territory, with meetings by video call." },
};

// Market links. Not every market has every service page.
const L = (m) => {
  const p = MK[m].prefix;
  return {
    home: p || "/",
    pricing: `${p}/pricing`, about: `${p}/about`, team: `${p}/team`, contact: `${p}/contact`, work: `${p}/our-work`,
    seo: `${p}/seo-services-for-small-business`, audit: `${p}/seo-audit-services`, content: `${p}/seo-content-writing-services`,
    technical: m === "ca" ? "/en-ca/technical-seo-agency" : `${p}/technical-seo-services`,
    web: { root: "/small-business-web-design", us: "/en-us/small-business-web-design-services", gb: "/en-gb/small-business-website-design", ca: "/en-ca/small-business-web-design" }[m],
    local: { root: "/local-seo-services", gb: "/en-gb/local-seo-services", ca: "/en-ca/local-seo-company" }[m],
    hub: AI_PATHS.hub[m], aeo: AI_PATHS.aeo[m], geo: AI_PATHS.geo[m],
  };
};

const priceRange = `${PLANS[0].price.split(" to ")[0]} to ${PLANS[PLANS.length - 1].price.split(" to ")[1]}`;
const fromPrice = PLANS[0].price.split(" to ")[0];

const gbText = (s) =>
  s.replace(/optimiz/g, "optimis").replace(/Optimiz/g, "Optimis").replace(/prioritiz/g, "prioritis").replace(/organiz/g, "organis")
    .replace(/inquir/g, "enquir").replace(/Inquir/g, "Enquir");
const gb = (v) => (typeof v === "string" ? gbText(v) : Array.isArray(v) ? v.map(gb) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, gb(x)])) : v);

// ---------- the two people ----------
export const PEOPLE = {
  asad: {
    slug: "asad-amin",
    name: "Asad Amin",
    first: "Asad",
    givenName: "Asad",
    familyName: "Amin",
    id: "person-asad-amin",
    image: "/img/asad-amin.webp",
    role: "Founder",
    jobTitle: "SEO, AEO and GEO Specialist",
    // One-sentence bio: reuse it word for word on LinkedIn, Fiverr, Upwork, Clutch and every author box.
    bio: "Asad Amin is an SEO, AEO and GEO specialist and the founder of ASAD, a small SEO and web agency run with co-founder Aqsa.",
    bio2: "Asad builds websites, writes SEO content and helps businesses get found on Google and in AI search tools such as ChatGPT, Google AI Overviews and Perplexity. Asad is also each client's main contact, from the first call to the monthly report.",
    sameAs: [SITE.linkedin, SITE.fiverr].filter(Boolean),
    profiles: [["LinkedIn", SITE.linkedin], ["Fiverr", SITE.fiverr]].filter(([, u]) => u),
    knowsAbout: ["Search engine optimization (SEO)", "Answer engine optimization (AEO)", "Generative engine optimization (GEO)", "AI search optimization", "SEO content writing", "Local SEO", "Web design", "WordPress", "Shopify"],
    other: "aqsa",
  },
  aqsa: {
    slug: "aqsa",
    name: "Aqsa",
    first: "Aqsa",
    givenName: "Aqsa",
    familyName: null, // [Asad to confirm the full name Aqsa wants on the site]
    id: "person-aqsa",
    image: "/img/AQSA.webp",
    role: "Co-founder",
    jobTitle: "Technical SEO, AEO and GEO Specialist",
    bio: "Aqsa is a technical SEO, AEO and GEO specialist and the co-founder of ASAD, the SEO and web agency run with founder Asad Amin.",
    bio2: "Aqsa leads SEO audits, technical SEO and site structure, so that websites are easy for Google and for AI search tools such as ChatGPT and Google AI Overviews to crawl, understand and quote.",
    sameAs: [], // [add Aqsa's LinkedIn and other profile links once Asad sends them]
    profiles: [],
    knowsAbout: ["Search engine optimization (SEO)", "Technical SEO", "SEO audits", "Site structure", "Schema markup", "Answer engine optimization (AEO)", "Generative engine optimization (GEO)", "Web development"],
    other: "asad",
  },
};

export const PERSON_PATHS = Object.fromEntries(
  Object.entries(PEOPLE).map(([k, who]) => [k, Object.fromEntries(Object.keys(MK).map((m) => [m, `${MK[m].prefix}/${who.slug}`]))]),
);

// hreflang groups (first = x-default). No Swedish page, by design.
export const PERSON_HREFLANG_GROUPS = Object.values(PERSON_PATHS).map((p) => [p.root, p.us, p.gb, p.ca]);

// ---------- page texts ----------
// Titles and H1s from the Semrush check of 30 Dec 2026 (07, section 6): "seo consultant" is the biggest and easiest
// term in every market, "seo expert" second; Aqsa's best fit is "technical seo consultant". "for Canada", not "in Canada":
// neither owner is based there. No "top/best/No. 1" until there is proof to back it (reviews, results, awards).
const META = {
  asad: {
    root: { metaTitle: "Asad Amin: SEO Expert and Consultant, AEO and GEO", h1: "Asad Amin, SEO Expert and Consultant" },
    us: { metaTitle: "Asad Amin: SEO Expert and Consultant for the US", h1: "Asad Amin, SEO Expert and Consultant for US Businesses" },
    gb: { metaTitle: "Asad Amin: SEO Expert and Consultant for the UK", h1: "Asad Amin, SEO Expert and Consultant for UK Businesses" },
    ca: { metaTitle: "Asad Amin: SEO Expert and Consultant for Canada", h1: "Asad Amin, SEO Expert and Consultant for Canadian Businesses" },
  },
  aqsa: {
    root: { metaTitle: "Aqsa: Technical SEO Consultant and Specialist", h1: "Aqsa, Technical SEO Consultant and Specialist" },
    us: { metaTitle: "Aqsa: Technical SEO Consultant for US Businesses", h1: "Aqsa, Technical SEO Consultant for US Businesses" },
    gb: { metaTitle: "Aqsa: Technical SEO Consultant for UK Businesses", h1: "Aqsa, Technical SEO Consultant for UK Businesses" },
    ca: { metaTitle: "Aqsa: Technical SEO Consultant for Canada", h1: "Aqsa, Technical SEO Consultant for Canadian Businesses" },
  },
};

// One natural line per market with the search terms people type (volumes in 07, section 6).
const KW_LINE = {
  asad: {
    root: "Whether you are looking for an SEO expert, an SEO specialist or an SEO consultant, the work is the same: a plan built on your data, the changes made on your site, and a report every month.",
    us: "Looking to hire an SEO expert or a freelance SEO consultant in the US? As a two-person agency, ASAD gives you the same direct contact as a freelancer, with two specialists on your project.",
    gb: "Looking for an SEO expert in the UK or a freelance SEO consultant? As a two-person agency, ASAD gives you the same direct contact as a freelancer, with two specialists on your project.",
    ca: "Looking for an SEO expert in Canada? Asad works remotely with Canadian businesses, so you get a dedicated SEO consultant without paying for a downtown office.",
  },
  aqsa: {
    root: "Some clients look for a technical SEO consultant, others for a technical SEO specialist or expert. The work is the same: find what stops Google and AI tools from reading your site, and fix it.",
    us: "Looking for a technical SEO consultant or a technical SEO specialist in the US? Aqsa works remotely with US businesses and makes the fixes, not only the report.",
    gb: "Looking for a technical SEO consultant or a technical SEO specialist in the UK? Aqsa works remotely with UK businesses and makes the fixes, not only the report.",
    ca: "Looking for a technical SEO consultant in Canada? Aqsa works remotely with Canadian businesses and makes the fixes, not only the report.",
  },
};

// Extra FAQ per person: answers the "what is the difference" questions buyers ask.
const EXTRA_FAQ = {
  asad: { q: "What is the difference between an SEO expert, an SEO specialist and an SEO consultant?", a: "The names overlap. A consultant usually plans and advises, a specialist usually carries out the work, and expert is a general word for both. Asad does both: the plan, and the changes on your website." },
  aqsa: { q: "What does a technical SEO consultant do?", a: "A technical SEO consultant finds and fixes what stops search engines and AI tools from crawling, indexing and understanding a website: broken links, slow pages, wrong redirects, duplicate pages, missing schema and a weak site structure." },
};

// Proof that would allow stronger wording (reviews, results, awards). Empty until Asad sends real, checkable items.
// Each item: { text: "...", source: "..." }. When this has items, a "Results and reviews" section shows on the page.
const PROOF = { asad: [], aqsa: [] };

const DESC = {
  asad: (m) => `Asad Amin, SEO, AEO and GEO specialist and founder of ASAD, helps ${MK[m].for} get found on Google and in ChatGPT. Plans from ${fromPrice} a month.`,
  aqsa: (m) => `Aqsa, technical SEO, AEO and GEO specialist and co-founder of ASAD, leads SEO audits and technical SEO for ${MK[m].for}. Plans from ${fromPrice} a month.`,
};

const link = (text, href) => (href ? `[${text}](${href})` : text);

function servicesSection(key, m) {
  const l = L(m);
  const who = PEOPLE[key];
  const bullets = key === "asad"
    ? [
        `${link("SEO for small businesses", l.seo)}: keyword research, service pages, local SEO and monthly reporting.`,
        `${link("AI SEO", l.hub)}: answer engine optimization (AEO) and generative engine optimization (GEO), so AI tools can find, quote and name your business.`,
        `${link("SEO content writing", l.content)}: service pages, guides and FAQs written to answer what your buyers ask.`,
        `${link("Web design", l.web)}: WordPress, Shopify and custom websites built to rank from day one.`,
        "Your main contact: plans, quotes, updates and the monthly report come from Asad.",
      ]
    : [
        `${link("SEO audits", l.audit)}: a full check of your site, ranked by impact, before any work starts.`,
        `${link("Technical SEO", l.technical)}: indexing, site speed, redirects, schema and site structure.`,
        `${link("Answer engine optimization (AEO)", l.aeo || l.hub)}: answer-first pages and FAQs that AI Overviews and AI chat tools can quote.`,
        `${link("Generative engine optimization (GEO)", l.geo)}: open crawler access for AI search tools and clear, consistent facts about your business.`,
        l.local ? `${link("Local SEO", l.local)}: Google Business Profile checks, location pages and consistent business details.` : "Local SEO: Google Business Profile checks, location pages and consistent business details.",
      ];
  return {
    h2: `What does ${who.name} do for clients?`,
    body: [`${who.first} works on these services for ${MK[m].for}:`],
    bullets,
  };
}

function page(key, m) {
  const who = PEOPLE[key];
  const other = PEOPLE[who.other];
  const l = L(m);
  const otherPath = PERSON_PATHS[who.other][m];
  const meta = META[key][m];
  const sections = [
    {
      h2: `${who.name} at a glance`,
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["Role", `${who.role} of ASAD, an SEO and web agency`],
          ["Specialist in", key === "asad" ? "SEO, AEO, GEO, SEO content and web design" : "Technical SEO, SEO audits, site structure, AEO and GEO"],
          ["Works with", MK[m].for === "businesses worldwide" ? "Businesses worldwide" : MK[m].for.replace(/^./, (c) => c.toUpperCase())],
          ["How", "Remotely, with meetings by video call"],
          ["Platforms", "WordPress, Shopify, WooCommerce and Next.js"],
          ["Prices", `Monthly plans from ${priceRange}, with a written quote in ${MK[m].cur} before any work starts`],
          ["Runs the agency with", `${other.name}, ${other.role.toLowerCase()}`],
          ["Contact", SITE.email],
        ],
      },
      after: [`Last updated: ${UPDATED}.`],
    },
    {
      h2: `Who is ${who.name}?`,
      body: [
        `${who.bio} ${who.bio2}`,
        `${who.first} and ${link(other.name, otherPath)} do the client work themselves, so there are no account managers in between. ${MK[m].reach.replace(/^Works/, `Together they work`)}`,
      ],
      after: [KW_LINE[key][m]],
    },
    servicesSection(key, m),
    {
      h2: `How does ${who.first} work with clients?`,
      ordered: true,
      body: ["Every project follows the same steps:"],
      bullets: [
        "A short video call about your business, your buyers and your goals.",
        "A review of your website, your Google Search Console data and how AI tools describe your business today.",
        `A plan ranked by impact and a written quote in ${MK[m].cur}. See ${link("our pricing", l.pricing)}.`,
        "Work on the highest impact changes first, with a report every month in plain English.",
      ],
    },
    {
      h2: `What will ${who.first} not promise?`,
      body: ["Some things no honest SEO specialist can promise, so these are not on offer:"],
      bullets: [
        "First place on Google for any keyword.",
        "A mention or a recommendation in ChatGPT, Gemini or any other AI tool.",
        "Bought reviews, fake reviews or paid links that put your site at risk.",
      ],
      after: [`What you get instead is a clear plan, steady work and honest monthly reports. You can meet ${link("the whole team", l.team)} and see the kind of projects we work on in ${link("our work", l.work)}.`],
    },
  ];
  if (PROOF[key].length) {
    sections.splice(3, 0, { h2: `What results has ${who.first} delivered?`, bullets: PROOF[key].map((x) => `${x.text} (${x.source})`) });
  }
  if (who.profiles.length) {
    sections.push({
      h2: `Where else can you find ${who.name}?`,
      body: [`These are ${who.first}'s official profiles:`],
      bullets: who.profiles.map(([n, u]) => `[${n}](${u})`),
    });
  }
  const faq = [
    { q: `Who is ${who.name}?`, a: `${who.bio} ${who.bio2.split(". ")[0].replace(/\.$/, "")}.` },
    { q: `Can I hire ${who.name} for SEO${MK[m].country ? ` in ${m === "us" ? "the US" : m === "gb" ? "the UK" : "Canada"}` : ""}?`, a: `Yes. ${MK[m].reach} Email ${SITE.email} with your website address to start.` },
    { q: `How much does it cost to work with ${who.name}?`, a: `Monthly SEO plans cost ${priceRange} a month, priced by the size of your website. AEO and GEO work is included, and you get a written quote in ${MK[m].cur} before any work starts.` },
    { q: `Can ${who.name} guarantee first place on Google or a mention in ChatGPT?`, a: "No. Nobody controls Google's rankings or what AI tools say. What you get is a clear plan, steady work and honest monthly reports." },
    EXTRA_FAQ[key],
    { q: `Does ${who.name} work alone?`, a: `No. ${who.first} runs the agency with ${other.name}, the ${other.role.toLowerCase()}, and both of them work on client projects.` },
  ];
  return {
    ...meta,
    metaDescription: DESC[key](m),
    tagline: `${who.role} of ASAD. ${who.jobTitle} for ${MK[m].for}.`,
    intro: `${who.bio} ${who.bio2.split(". ")[0].replace(/\.$/, "")}.`,
    ctaLabel: `Contact ${who.first}`,
    profile: { name: who.name, role: `${who.role}, ${who.jobTitle}`, image: who.image, links: who.profiles },
    bullets: [],
    sections,
    faq,
    contactTitle: `Work with ${who.name}`,
    contactLead: `Email your website address and what you want to be found for. ${who.first} or ${other.first} replies within one working day with the next steps and a written quote in ${MK[m].cur}.`,
    mailSubject: `SEO enquiry for ${who.name}${MK[m].country ? ` (${MK[m].country})` : ""}`,
  };
}

// ---------- schema: ProfilePage with a Person as its main entity, tied to the Organization by @id ----------
function buildSchema(p, { absoluteUrl, SITE }) {
  const who = PEOPLE[p.personKey];
  const other = PEOPLE[who.other];
  const url = absoluteUrl(p.path);
  const personId = `${SITE.url}/#${who.id}`;
  const person = {
    "@type": "Person",
    "@id": personId,
    name: who.name,
    givenName: who.givenName,
    ...(who.familyName ? { familyName: who.familyName } : {}),
    jobTitle: who.jobTitle,
    description: `${who.bio} ${who.bio2}`,
    image: absoluteUrl(who.image),
    url: absoluteUrl(PERSON_PATHS[p.personKey].root), // entity home: the worldwide page
    ...(who.sameAs.length ? { sameAs: who.sameAs } : {}),
    worksFor: { "@id": `${SITE.url}/#organization` },
    colleague: { "@id": `${SITE.url}/#${other.id}` },
    knowsAbout: who.knowsAbout,
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: p.metaTitle,
      description: p.metaDescription,
      inLanguage: p.hreflang,
      dateModified: UPDATED_ISO,
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntity: person,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: p.hreflang,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(L(p.market).home) },
        { "@type": "ListItem", position: 2, name: "Our team", item: absoluteUrl(L(p.market).team) },
        { "@type": "ListItem", position: 3, name: who.name, item: url },
      ],
    },
  ];
}

export const PERSON_PAGES = Object.entries(PERSON_PATHS).flatMap(([key, paths]) =>
  Object.entries(paths).map(([m, path]) => {
    let pg = page(key, m);
    if (m === "gb") pg = gb(pg);
    return {
      ...pg,
      path,
      market: m,
      personKey: key,
      schemaType: "ProfilePage",
      hreflang: MK[m].hreflang,
      ogLocale: MK[m].ogLocale,
      country: MK[m].country,
      heroImage: "/img/about-hero.webp",
      draft: true,
      buildSchema,
    };
  }),
);
