// AI search service pages (DRAFT, 30 Dec 2026): AI SEO hub, AEO services and GEO services
// for the worldwide root, US, UK and Canada. Keyword map: seo/ai-search-profiles/06-aeo-geo-competitors-by-market-2026-12-30.md
// (sections 4 and 5). Methods: 05-advanced-aeo-geo-2026-12-30.md.
// Rules: answer first, a key facts table near the top, open prices, no guarantees, no invented results or case studies.
// UK pages use UK spelling (gb() below). Canada has no separate AEO page: AEO is a section on the Canadian hub.
import { PLANS } from "./pricing.js";

// The AI visibility audit has no separate price: it is included in the first month of every plan (Asad, 30 Dec 2026),
// like the SEO audit on the pricing pages.
const AUDIT_INCLUDED = "included in the first month of every plan, at no extra cost";

const UPDATED = "30 December 2026";
const UPDATED_ISO = "2026-12-30";

const MK = {
  root: { prefix: "", hreflang: "en", ogLocale: "en_US", country: null, cur: "your currency", where: "businesses worldwide", reach: "We work remotely with businesses in any country, in English and Swedish." },
  us: { prefix: "/en-us", hreflang: "en-US", ogLocale: "en_US", country: "United States", cur: "USD", where: "US businesses", reach: "We work remotely with businesses in every US state." },
  gb: { prefix: "/en-gb", hreflang: "en-GB", ogLocale: "en_GB", country: "United Kingdom", cur: "GBP", where: "UK businesses", reach: "We work remotely with businesses across England, Scotland, Wales and Northern Ireland." },
  ca: { prefix: "/en-ca", hreflang: "en-CA", ogLocale: "en_CA", country: "Canada", cur: "CAD", where: "Canadian businesses", reach: "We work remotely with businesses across Canada, in English." },
};

// Page addresses per market. AEO has no Canadian page.
export const AI_PATHS = {
  hub: { root: "/ai-seo-services", us: "/en-us/ai-seo-services", gb: "/en-gb/ai-seo-agency", ca: "/en-ca/ai-seo-agency" },
  aeo: { root: "/answer-engine-optimization-services", us: "/en-us/aeo-services", gb: "/en-gb/answer-engine-optimisation-services" },
  geo: { root: "/generative-engine-optimization-services", us: "/en-us/generative-engine-optimization-services", gb: "/en-gb/generative-engine-optimisation-agency", ca: "/en-ca/generative-engine-optimization-services" },
};

// hreflang groups (first = x-default). The Swedish pages join each group.
export const AI_HREFLANG_GROUPS = [
  [AI_PATHS.hub.root, AI_PATHS.hub.us, AI_PATHS.hub.gb, AI_PATHS.hub.ca, "/sv-se/tjanster/ai-seo"],
  [AI_PATHS.aeo.root, AI_PATHS.aeo.us, AI_PATHS.aeo.gb, "/sv-se/tjanster/aeo"],
  [AI_PATHS.geo.root, AI_PATHS.geo.us, AI_PATHS.geo.gb, AI_PATHS.geo.ca, "/sv-se/tjanster/geo"],
];

// UK English spelling for /en-gb/ text (paths are left alone).
const gbText = (s) =>
  s.replace(/optimiz/g, "optimis").replace(/Optimiz/g, "Optimis").replace(/prioritiz/g, "prioritis").replace(/organiz/g, "organis")
    .replace(/inquir/g, "enquir").replace(/Inquir/g, "Enquir").replace(/catalogs/g, "catalogues").replace(/recogniz/g, "recognis");
const gb = (v) => (typeof v === "string" ? gbText(v) : Array.isArray(v) ? v.map(gb) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, gb(x)])) : v);

const L = (m) => {
  const p = MK[m].prefix;
  return {
    // team: switch to `${p}/team` once the team pages are live.
    pricing: `${p}/pricing`, team: `${p}/about#team`, contact: `${p}/contact`, seo: `${p}/seo-services-for-small-business`,
    audit: `${p}/seo-audit-services`, technical: m === "ca" ? "/en-ca/technical-seo-agency" : `${p}/technical-seo-services`,
    hub: AI_PATHS.hub[m], aeo: AI_PATHS.aeo[m], geo: AI_PATHS.geo[m],
  };
};

const priceRange = `${PLANS[0].price.split(" to ")[0]} to ${PLANS[PLANS.length - 1].price.split(" to ")[1]}`; // "$150 to $1,200+"
const fromPrice = PLANS[0].price.split(" to ")[0]; // "$150"
const planRows = PLANS.map((pl) => [`${pl.name} (${pl.size})`, `${pl.price} a month`, pl.fit]);

const DEF = {
  aeo: "Answer engine optimization (AEO) is the work of making your pages the answer that Google AI Overviews, featured snippets, People Also Ask, voice assistants and AI chat tools pick and quote when someone asks a question.",
  geo: "Generative engine optimization (GEO) is the work of getting your business named, cited and recommended in answers that generative AI tools write, such as ChatGPT, Gemini, Perplexity, Microsoft Copilot and Google AI Mode.",
  aiseo: "AI SEO is search engine optimization for both kinds of search: the classic Google results and the answers written by AI tools. It combines normal SEO with answer engine optimization (AEO) and generative engine optimization (GEO).",
};

const TOOLS = "Google AI Overviews and AI Mode, ChatGPT, Gemini, Perplexity and Microsoft Copilot";

const keyFacts = (m, rows) => ({
  h2: "Key facts",
  table: { head: ["Question", "Answer"], rows },
  after: [`Last updated: ${UPDATED}. We update these facts when our prices or services change.`],
});

const commonFacts = (m) => [
  ["Which AI tools?", TOOLS],
  ["First step", `AI visibility audit, ${AUDIT_INCLUDED}`],
  ["Monthly price", `${priceRange} a month, priced by the size of your website`],
  ["Quote", `Written quote in ${MK[m].cur} before any work starts`],
  ["Who does the work", "Asad Amin and Aqsa, the two owners of the agency"],
  ["Guarantees", "None. No one controls what AI tools say, and we will not pretend to"],
];

const auditSection = (m, focus) => ({
  h2: `What is in the AI visibility audit${focus ? ` for ${focus}` : ""}?`,
  body: [
    `The AI visibility audit is the first step and is ${AUDIT_INCLUDED}. It shows where AI tools mention your business today, where they name your competitors instead, and what to fix first.`,
  ],
  bullets: [
    "We agree a list of the questions your buyers ask before they choose a provider.",
    `We ask those questions in ${TOOLS}, and record whether your business is named, cited or missing.`,
    "We note which competitors and which websites the answers lean on, such as review sites, lists and directories.",
    "We check that the crawlers behind AI search can reach your site, including OAI-SearchBot for ChatGPT search and Bingbot, which Copilot depends on.",
    "We check your schema, your page structure and whether your business name and details match across the web.",
  ],
  after: [
    "You get a short report in plain English with the fixes ranked by impact. You can use it with your own team, or ask us to do the work on a monthly plan.",
  ],
});

const pricingSection = (m) => ({
  h2: "How much does it cost?",
  body: [
    `AI search work (AEO and GEO) is part of our monthly SEO plans, not an extra charge. Plans cost ${priceRange} a month and are priced by the size of your website. You get a written quote in ${MK[m].cur} before any work starts.`,
  ],
  table: { head: ["Plan", "Price", "Best for"], rows: planRows },
  after: [
    `Most agencies in our research do not publish prices for AI search work, and those that do usually start at several thousand a month. See our full [pricing page](${L(m).pricing}) for what each plan includes.`,
  ],
});

const teamSection = (m) => ({
  h2: "Who will do the work?",
  body: [
    `[Asad Amin](${MK[m].prefix}/asad-amin) and [Aqsa](${MK[m].prefix}/aqsa), the two owners of the agency, do the work themselves. There are no account managers in between, and you talk to the people who change your pages. Read more about [our team](${L(m).team}). ${MK[m].reach}`,
  ],
});

const noGuaranteeFaq = { q: "Can you guarantee that ChatGPT or Google will mention my business?", a: "No. AI tools decide for themselves what to say, and their answers change from one day to the next. We improve the signals they rely on, measure the results every month and show you the numbers, but no honest agency can guarantee a mention or a citation." };

const contactBlock = (m, topic) => ({
  contactTitle: "Get started with an AI visibility audit",
  contactLead: `Email us your website address and the services you want to be found for. We reply within one working day with the next steps and a written quote in ${MK[m].cur}.`,
  mailSubject: `AI visibility audit: ${topic}${MK[m].country ? ` (${MK[m].country})` : ""}`,
});

// ---------- 1. AI SEO hub ----------
const HUB_META = {
  root: { metaTitle: "AI SEO Services: SEO, AEO and GEO With Clear Prices", metaDescription: `AI SEO services that help your business show up in Google AI Overviews, ChatGPT and Perplexity: AEO, GEO and SEO in one plan from ${fromPrice} a month.`, h1: "AI SEO Services for Google AI Overviews, ChatGPT and Perplexity" },
  us: { metaTitle: "AI SEO Services for US Businesses: AEO and GEO", metaDescription: `AI SEO services for US businesses: get found in Google AI Overviews, ChatGPT and Perplexity. AEO, GEO and SEO in one plan from ${fromPrice} a month.`, h1: "AI SEO Services for US Businesses" },
  gb: { metaTitle: "AI SEO Agency UK: AEO and GEO With Published Prices", metaDescription: `AI SEO agency for UK businesses: get found in Google AI Overviews, ChatGPT and Perplexity. AEO, GEO and SEO in one plan from ${fromPrice} a month.`, h1: "AI SEO Agency for UK Businesses" },
  ca: { metaTitle: "AI SEO Agency in Canada: AEO and GEO Services", metaDescription: `AI SEO agency for Canadian businesses: get found in Google AI Overviews, ChatGPT and Perplexity. AEO, GEO and SEO in one plan from ${fromPrice} a month.`, h1: "AI SEO Agency for Canadian Businesses" },
};

function hub(m) {
  const l = L(m);
  const agency = m === "gb" || m === "ca";
  const who = agency ? "an AI SEO agency" : "AI SEO services";
  const sections = [
    keyFacts(m, [["What we do", "AI SEO: normal SEO plus AEO and GEO, in one plan"], ...commonFacts(m)]),
    {
      h2: agency ? "What does an AI SEO agency do?" : "What are AI SEO services?",
      body: [
        `${DEF.aiseo} ${agency ? "An AI SEO agency" : "AI SEO services"} make sure your business is easy for both to find, understand and recommend.`,
        "More and more buyers ask an AI tool before they search, and Google now shows an AI Overview above the normal results for many questions. If the AI answer names three of your competitors and not you, ranking on page one is no longer enough.",
        `AI search builds on the same foundations as SEO: pages that can be crawled and indexed, clear answers and a business that other websites talk about. That is why we sell it as part of [our SEO services](${l.seo}), not as a separate product.`,
      ],
    },
    {
      h2: "What is the difference between SEO, AEO and GEO?",
      body: ["The three overlap, and many agencies use the words differently. This is how we use them:"],
      table: {
        head: ["Term", "Goal", "Where it shows"],
        rows: [
          ["SEO", "Rank your pages in the normal search results", "Google and Bing results pages"],
          ["AEO", "Make your page the answer that gets quoted", "AI Overviews, featured snippets, People Also Ask, voice assistants"],
          ["GEO", "Get your business named and recommended by AI tools", "ChatGPT, Gemini, Perplexity, Copilot, Google AI Mode"],
        ],
      },
      after: m === "ca"
        ? [`Read more about [generative engine optimization](${l.geo}).`]
        : [`Read more about [answer engine optimization](${l.aeo}) and [generative engine optimization](${l.geo}).`],
    },
    {
      h2: `What is included in our ${agency ? "AI SEO agency" : "AI SEO"} work?`,
      body: ["Every plan covers the same steps, in order of impact:"],
      bullets: [
        "AI visibility audit: who AI tools name for your buyers' questions today.",
        "Crawler access and indexing: Google, Bing and the AI search crawlers can reach your pages.",
        "Answer-first pages: each key page opens with a clear answer and plain facts that AI tools can quote.",
        "FAQs and schema: Service, FAQPage and Organization markup that matches what the page shows.",
        "Consistent business details: the same name, services and contact details on your site and your profiles.",
        "Mentions on other websites: lists, directories and industry sites, without paid links.",
        "A monthly report with AI answers checked again and AI referrals from Google Analytics.",
      ],
    },
    ...(m === "ca"
      ? [{
          h2: "Do you offer answer engine optimization (AEO) in Canada?",
          body: [
            `Yes, it is part of every Canadian plan. ${DEF.aeo}`,
            "In practice we rewrite your key pages so each section opens with a direct answer, add the questions your buyers ask with short answers, and mark them up with FAQ schema. Those are the passages Google and AI tools tend to lift into their answers.",
          ],
        }]
      : []),
    auditSection(m),
    {
      h2: "How do AI tools choose which businesses to name?",
      body: [
        "No AI company publishes a full list of signals, but the engines' own guides and large studies point the same way:",
      ],
      bullets: [
        "Google says AI Overviews and AI Mode use the same index and the same basics as normal search: the page must be indexed and eligible to show a snippet.",
        "OpenAI says a site has to allow OAI-SearchBot to appear in ChatGPT search results.",
        "An Ahrefs study of 75,000 brands (2025) found that web mentions of a brand matched AI Overview visibility more closely than backlinks did.",
        "Ahrefs also found that 44% of AI citations come from the first 30% of a page, which is why we put the answer first.",
        "The GEO research paper from Princeton and others (2024) found that adding statistics, quotations and sources made content more visible in AI answers, and that keyword stuffing made it less visible.",
      ],
    },
    pricingSection(m),
    teamSection(m),
  ];
  const faq = [
    { q: "What is AI SEO?", a: DEF.aiseo },
    { q: "What is the difference between AEO and GEO?", a: "AEO aims to make your page the answer that gets quoted, for example in an AI Overview or a featured snippet. GEO aims to get your business named and recommended in answers written by AI tools such as ChatGPT and Perplexity. The work overlaps, so we do both in one plan." },
    { q: "How much do AI SEO services cost?", a: `AI search work is part of our monthly SEO plans, which cost ${priceRange} a month by website size. The AI visibility audit is ${AUDIT_INCLUDED}.` },
    noGuaranteeFaq,
    { q: "How long does AI SEO take?", a: "Changes to your own pages can show up once search engines have crawled them again, often within weeks. Mentions on other websites, which matter most for AI answers, usually take months. We report progress every month." },
    { q: "Do I need an llms.txt file?", a: "Google says llms.txt has no effect on Google Search or its AI features. It does no harm, but we do not sell it as a fix." },
    { q: "Will AI SEO hurt my normal Google rankings?", a: "No. It builds on the same foundations as SEO: crawlable pages, clear answers and a trusted business. The same work helps both." },
    { q: "Who does the work?", a: "Asad Amin and Aqsa, the two owners of the agency. You talk directly to the people who do the work." },
  ];
  return {
    ...HUB_META[m],
    serviceType: "AI SEO",
    tagline: "Get your business named in AI answers, not only ranked in the blue links.",
    intro: `${agency ? `We are an AI SEO agency for ${MK[m].where}. We help you` : `Our AI SEO services help ${MK[m].where}`} show up when buyers ask Google, ChatGPT, Gemini or Perplexity who to hire. Every plan includes SEO, AEO and GEO for ${priceRange} a month, and starts with an AI visibility audit in the first month.`,
    ctaLabel: "Start with an AI visibility audit",
    bullets: [
      "An AI visibility audit in the first month, included in the price.",
      "SEO, AEO and GEO in one plan, with published prices.",
      "Pages rewritten so AI tools can quote clear, current facts.",
      "Mentions on lists, directories and industry sites, without paid links.",
      "A monthly report on AI answers and AI referrals.",
    ],
    sections,
    stepsTitle: "How does our AI SEO work go, step by step?",
    steps: STEPS,
    faq,
    ...contactBlock(m, "AI SEO"),
  };
}

const STEPS = [
  "Audit: we ask AI tools your buyers' questions and record who gets named.",
  "Plan: we agree the questions, pages and websites to work on first.",
  "Basics: crawler access, Bing indexing, schema and consistent business details.",
  "Pages: answer-first rewrites, clear facts and FAQs on your key pages.",
  "Mentions: your business listed on relevant lists, directories and profiles.",
  "Report: AI answers checked again every month, with the next steps.",
];

// ---------- 2. AEO services ----------
const AEO_META = {
  root: { metaTitle: "Answer Engine Optimization Services (AEO) With Prices", metaDescription: `Answer engine optimization services: make your pages the answer in AI Overviews, featured snippets and AI chat. Audit included, plans from ${fromPrice} a month.`, h1: "Answer Engine Optimization Services" },
  us: { metaTitle: "AEO Services: Answer Engine Optimization in the US", metaDescription: `AEO services for US businesses: get your pages quoted in Google AI Overviews, featured snippets and ChatGPT. Audit included, plans from ${fromPrice} a month.`, h1: "AEO Services for US Businesses" },
  gb: { metaTitle: "Answer Engine Optimisation Services UK (AEO)", metaDescription: `Answer engine optimisation services for UK businesses: get quoted in AI Overviews, featured snippets and AI chat. Audit included, plans from ${fromPrice} a month.`, h1: "Answer Engine Optimization Services for UK Businesses" },
};

function aeo(m) {
  const l = L(m);
  const sections = [
    keyFacts(m, [["What AEO is", "Making your page the answer that AI tools and Google quote"], ...commonFacts(m)]),
    {
      h2: m === "us" ? "What are AEO services?" : "What are answer engine optimization services?",
      body: [
        DEF.aeo,
        `${m === "us" ? "AEO services" : "Answer engine optimization services"} change your key pages so that they answer your buyers' questions in a way these tools can lift and quote: a direct answer first, then the details, with plain facts and the question written as a heading.`,
        `AEO is one part of [AI SEO](${l.hub}). The other part, [generative engine optimization (GEO)](${l.geo}), is about getting your business recommended by name in AI answers.`,
      ],
    },
    {
      h2: "What do our AEO services include?",
      bullets: [
        "Question research: the questions your buyers ask in Google, People Also Ask, forums and AI tools.",
        "Answer-first rewrites: each key section opens with a one or two sentence answer.",
        "A key facts block near the top of service and pricing pages, with a visible update date.",
        "FAQ sections with short, complete answers and FAQPage schema that matches the page.",
        "Service, Organization and Breadcrumb schema joined together, so search engines know who offers what.",
        "Featured snippet formats where they fit: short definitions, steps, tables and lists.",
        "Tracking: which questions now show your page in AI Overviews, snippets and AI chat answers.",
      ],
    },
    {
      h2: "Why does answer-first content get quoted more often?",
      body: [
        "AI tools and Google's snippets pull a passage, not a whole page. The passage that answers the question directly and makes sense on its own has the best chance.",
        "An Ahrefs study found that 44% of AI citations come from the first 30% of a page. Microsoft's Bing team wrote in 2026 that AI answers need clear, supportable facts, and that out-of-date facts lead straight to wrong answers. That is why we put the answer and the key facts at the top, and keep them current.",
      ],
    },
    {
      h2: "Which pages do we optimize first?",
      body: ["We start where an answer is closest to a sale:"],
      bullets: [
        "Service pages: what you do, for whom, where and at what price.",
        "Pricing pages: clear ranges and what is included.",
        "Comparison and \"how much does it cost\" questions in your field.",
        "Your FAQ and about pages, so your business facts are stated once and clearly.",
      ],
      after: ["Blog posts come later. Google's guidance is to write for people and not to split pages into small pieces for AI, so we improve real pages rather than publish dozens of thin question pages."],
    },
    auditSection(m, "AEO"),
    pricingSection(m),
    teamSection(m),
  ];
  const faq = [
    { q: "What is answer engine optimization (AEO)?", a: DEF.aeo },
    { q: "Is AEO different from SEO?", a: "AEO is part of SEO. SEO gets your page into the results; AEO shapes the page so that its answer is the one that gets quoted. The same technical basics apply to both." },
    { q: "Is AEO the same as GEO?", a: "They overlap. AEO focuses on your page being quoted as the answer. GEO focuses on your business being named and recommended in AI tools such as ChatGPT. We do both in one plan." },
    { q: "How much do AEO services cost?", a: `AEO is part of our monthly SEO plans, which cost ${priceRange} a month by website size. The AI visibility audit is ${AUDIT_INCLUDED}.` },
    noGuaranteeFaq,
    { q: "Does FAQ schema still help?", a: "Google shows FAQ rich results only for a small number of sites, but the questions and answers on the page still help search engines and AI tools understand it. We add the schema only when it matches visible text." },
    { q: "How soon will my pages show up in AI answers?", a: "Rewritten pages can be picked up once they are crawled again, often within weeks. Some questions take longer, and some answers lean on other websites, which is why we also work on mentions." },
  ];
  return {
    ...AEO_META[m],
    serviceType: "Answer engine optimization",
    tagline: "Make your page the answer that AI tools and Google quote.",
    intro: `${m === "us" ? "Our AEO services" : "Our answer engine optimization services"} help ${MK[m].where} become the answer when buyers ask Google, ChatGPT or Perplexity a question. We rewrite your key pages answer first, add clear facts and FAQs, and track which questions now quote you. AEO is included in every plan from ${priceRange} a month.`,
    ctaLabel: "Start with an AI visibility audit",
    bullets: [
      "Pages that open with a direct answer AI tools can quote.",
      "Key facts and FAQs with schema that matches the page.",
      "Question research across Google and AI tools.",
      "An AI visibility audit in month one, then plans with published prices.",
      "No guarantees, just honest monthly tracking.",
    ],
    sections,
    stepsTitle: "How does our AEO work go, step by step?",
    steps: STEPS,
    faq,
    ...contactBlock(m, "AEO"),
  };
}

// ---------- 3. GEO services ----------
const GEO_META = {
  root: { metaTitle: "Generative Engine Optimization Services With Prices", metaDescription: `Generative engine optimization services: get your business named in ChatGPT, Gemini, Perplexity and Google AI Mode. Audit included, plans from ${fromPrice} a month.`, h1: "Generative Engine Optimization Services" },
  us: { metaTitle: "Generative Engine Optimization Services in the US", metaDescription: `Generative engine optimization services for US businesses: get named in ChatGPT, Gemini, Perplexity and AI Mode. Audit included, plans from ${fromPrice} a month.`, h1: "Generative Engine Optimization Services for US Businesses" },
  gb: { metaTitle: "Generative Engine Optimisation Agency UK (GEO)", metaDescription: `Generative engine optimisation agency for UK businesses: get named in ChatGPT, Gemini, Perplexity and AI Mode. Audit included, plans from ${fromPrice} a month.`, h1: "Generative Engine Optimization Agency for UK Businesses" },
  ca: { metaTitle: "Generative Engine Optimization Services Canada", metaDescription: `Generative engine optimization services in Canada: get named in ChatGPT, Gemini, Perplexity and AI Mode. Audit included, plans from ${fromPrice} a month.`, h1: "Generative Engine Optimization Services for Canadian Businesses" },
};

function geo(m) {
  const l = L(m);
  const agency = m === "gb";
  const sections = [
    keyFacts(m, [["What GEO is", "Getting your business named and recommended in AI answers"], ...commonFacts(m)]),
    {
      h2: agency ? "What does a generative engine optimization agency do?" : "What are generative engine optimization services?",
      body: [
        DEF.geo,
        `${agency ? "A GEO agency" : "GEO services"} work on two things: what your own website says about your business, and what other websites say about it. AI tools build their answers from both, and they tend to recommend businesses that many trusted sources describe in the same way.`,
        `GEO is one part of [AI SEO](${l.hub})${l.aeo ? `. The other part, [answer engine optimization (AEO)](${l.aeo}), is about getting your page quoted as the answer` : ""}.`,
      ],
    },
    {
      h2: "What do our GEO services include?",
      bullets: [
        "Prompt research: the questions buyers ask AI tools when they compare providers in your field.",
        "Entity clarity: one consistent business name, description, services and contact details on your site and every profile.",
        "Organization and Person schema joined with your LinkedIn and other profiles, so AI tools can connect the dots.",
        "Mentions on other websites: \"best of\" lists, directories, industry sites and review platforms that AI answers lean on.",
        "Crawler access: OAI-SearchBot, PerplexityBot, Googlebot and Bingbot allowed, and new pages sent to Bing with IndexNow.",
        "Clear facts and sourced numbers on your key pages, with a visible update date.",
        "A monthly report: the same prompts checked again, who AI tools name, and AI referrals in Google Analytics.",
      ],
    },
    {
      h2: "Why do mentions on other websites matter for GEO?",
      body: [
        "An Ahrefs study of 75,000 brands (2025) found that how often a brand is mentioned on the web matched its visibility in Google AI Overviews more closely than any other factor they tested, and much more closely than backlinks.",
        "A 2026 study by Analyze AI of over 115,000 citations found that ChatGPT took most of its sources from company websites, while Perplexity and Google AI Mode leaned more on lists, comparisons, reviews and editorial sites. So GEO needs both: a strong website and a business that other sites talk about.",
        "We earn these mentions by asking relevant lists and directories to include you and by keeping your profiles accurate. We do not buy links or post fake reviews.",
      ],
    },
    {
      h2: "How do you measure GEO?",
      bullets: [
        "The same buyer prompts checked in each AI tool every month: are you named, cited or missing, and who is named instead.",
        "AI referrals in Google Analytics 4, including visits from ChatGPT links, which carry utm_source=chatgpt.com.",
        "Bing Webmaster Tools' AI Performance report, which shows how often Copilot and Bing's AI answers cite your pages.",
        "Search Console for the normal Google results that AI Overviews build on.",
      ],
      after: ["AI answers change from one day to the next, so we look at trends over several months, not single answers."],
    },
    auditSection(m, "GEO"),
    pricingSection(m),
    teamSection(m),
  ];
  const faq = [
    { q: "What is generative engine optimization (GEO)?", a: DEF.geo },
    { q: "Is GEO the same as AEO?", a: "They overlap. GEO focuses on your business being named and recommended in AI tools such as ChatGPT and Perplexity. AEO focuses on your page being quoted as the answer, for example in an AI Overview. We do both in one plan." },
    { q: "Does GEO replace SEO?", a: "No. AI tools lean on pages that search engines can crawl and trust, so GEO builds on SEO. If your site is not indexed, it is very unlikely to be cited." },
    { q: "How much do generative engine optimization services cost?", a: `GEO is part of our monthly SEO plans, which cost ${priceRange} a month by website size. The AI visibility audit is ${AUDIT_INCLUDED}.` },
    noGuaranteeFaq,
    { q: "How do I get my business recommended by ChatGPT?", a: "Make sure ChatGPT's search crawler (OAI-SearchBot) can reach your site, state your services and facts clearly on your own pages, and get mentioned on the lists, directories and review sites that come up for your field. That is the core of our GEO work." },
    { q: "How long does GEO take?", a: "Fixes on your own site can be picked up within weeks. Mentions on other websites usually take a few months to build and to show up in AI answers." },
  ];
  return {
    ...GEO_META[m],
    serviceType: "Generative engine optimization",
    tagline: "Get your business named and recommended when buyers ask AI tools.",
    intro: `${agency ? "We are a generative engine optimization agency for UK businesses." : `Our generative engine optimization services help ${MK[m].where} get named in ChatGPT, Gemini, Perplexity and Google AI Mode.`} We make your business facts clear on your own site, get you mentioned on the websites AI tools trust, and check every month who AI names for your buyers' questions. GEO is included in every plan from ${priceRange} a month.`,
    ctaLabel: "Start with an AI visibility audit",
    bullets: [
      "An audit of what AI tools say about you today, included in month one.",
      "Clear, consistent business facts on your site and profiles.",
      "Mentions on lists, directories and industry sites, without paid links.",
      "AI crawlers allowed and Bing kept up to date.",
      "Monthly tracking of who AI tools name for your buyers' questions.",
    ],
    sections,
    stepsTitle: "How does our GEO work go, step by step?",
    steps: STEPS,
    faq,
    ...contactBlock(m, "GEO"),
  };
}

// ---------- schema ----------
// Service, FAQPage, BreadcrumbList and WebPage, tied to the Organization in layout.jsx by @id.
function buildSchema(p, { absoluteUrl, SITE }) {
  const url = absoluteUrl(p.path);
  const org = { "@id": `${SITE.url}/#organization` };
  const home = absoluteUrl(MK[p.market].prefix || "/");
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: p.metaTitle,
      description: p.metaDescription,
      inLanguage: p.hreflang,
      dateModified: UPDATED_ISO,
      isPartOf: { "@id": `${SITE.url}/#website` },
      primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(p.heroImage), caption: "Illustration of an SEO dashboard with organic traffic, keyword rankings and top keywords" },
      about: { "@id": `${url}#service` },
      mainEntity: { "@id": `${url}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: p.h1,
      serviceType: p.serviceType,
      description: p.metaDescription,
      url,
      provider: org,
      areaServed: p.country ? { "@type": "Country", name: p.country } : "Worldwide",
      offers: [
        {
          "@type": "Offer",
          name: "Monthly SEO, AEO and GEO plan (AI visibility audit included in the first month)",
          url: absoluteUrl(L(p.market).pricing),
          seller: org,
          priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "USD", minPrice: PLANS[0].min, unitText: "MONTH" },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: p.hreflang,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: home },
        { "@type": "ListItem", position: 2, name: p.h1, item: url },
      ],
    },
  ];
}


// ---------- shared sections added after the SERP research of 30 Dec (gaps in the top pages) ----------
const signsSection = (type) => ({
  h2: type === "aeo" ? "Are your pages missing from AI answers?" : "Is your business missing from AI answers?",
  body: ["These are the signs we see most often when a business is invisible in AI search:"],
  bullets: [
    "AI tools name three competitors when someone asks for a provider like you, and not you.",
    "You rank on page one, but the AI Overview above the results quotes another website.",
    "ChatGPT or Gemini gets your services, prices or location wrong.",
    "Your rankings hold steady while clicks from Google fall.",
    "Your key pages are missing from Bing, which Microsoft Copilot depends on.",
    "Your robots.txt or firewall blocks the crawlers that AI search tools use.",
  ],
  after: ["If two or more of these sound familiar, the AI visibility audit is the place to start."],
});

const platformsSection = () => ({
  h2: "Which AI platforms do you optimize for?",
  body: ["We cover the AI tools your buyers are most likely to use. Each one finds its sources in a different way, so the checks differ too:"],
  table: {
    head: ["AI platform", "Where its answers come from", "What we check"],
    rows: [
      ["Google AI Overviews and AI Mode", "Google's own search index", "Indexing, snippet eligibility and answer-first passages"],
      ["Gemini", "Google Search", "The same Google basics, plus clear facts about your business"],
      ["ChatGPT search", "Pages that OpenAI's OAI-SearchBot can crawl", "Crawler access, clear facts and mentions on other sites"],
      ["Perplexity", "Pages that PerplexityBot can crawl, often lists and reviews", "Crawler access and mentions on lists and review sites"],
      ["Microsoft Copilot", "Bing's index", "Bing Webmaster Tools, Bing indexing and IndexNow"],
    ],
  },
  after: ["You do not need different content for each AI tool. Clear pages, open crawler access and a business that other sites mention work across all of them."],
});

const measureSection = () => ({
  h2: "How do you measure AI visibility?",
  bullets: [
    "The same buyer questions checked in each AI tool every month: are you named, quoted or missing, and who is named instead.",
    "Visits from AI tools in Google Analytics 4, including ChatGPT links, which carry utm_source=chatgpt.com.",
    "Bing Webmaster Tools' AI Performance report, which shows how often Copilot and Bing's AI answers cite your pages.",
    "Search Console for the Google results that AI Overviews build on, and the enquiries your pages bring in.",
  ],
  after: ["AI answers change from one day to the next, so we judge progress over several months, not by single answers."],
});

const chooseSection = (type, m) => {
  const what = type === "aeo" ? (m === "us" ? "an AEO agency" : "an answer engine optimization agency") : type === "geo" ? (m === "gb" ? "a GEO agency" : "a generative engine optimization agency") : m === "ca" ? "between AI SEO agencies" : "an AI SEO agency";
  return {
    h2: `How do you choose ${what}?`,
    body: [`Before you sign with ${what.replace(/^between /, "one of several ")}, ask these questions. They are the same ones we would want a client to ask us:`],
    bullets: [
      "Will they show you the actual questions they test and the AI answers they get, not only a score?",
      "Do they promise first place in ChatGPT or Google? No one can, so treat a guarantee as a warning sign.",
      "Do they make the fixes on your site, or only send a report?",
      "Are the prices published, and is AI search an extra charge on top of SEO?",
      "How do they earn mentions? Paid links and fake reviews can harm you.",
      "Who does the work, and can you talk to them directly?",
    ],
  };
};

// Supporting keywords from 06 section 4, one natural line on the matching page.
const KW_LINE = {
  hub: {
    root: "Some clients call this AI search optimization services, others hire an AI SEO consultant. The work is the same: you work directly with the two owners of the agency.",
    us: "Some US clients call this AI search optimization services, others look for an AI SEO consultant. The work is the same, and you work directly with the two owners of the agency.",
    gb: "Some UK clients look for an AI search agency or an AI SEO consultancy. We are a small AI SEO agency working with UK businesses, so you deal directly with the two owners.",
    ca: "Canadian clients compare several AI SEO agencies before they choose. We are a small team, so you work directly with the two owners.",
  },
  aeo: {
    root: "Looking for an answer engine optimization agency or AEO consulting? Every plan includes the AEO work described here.",
    us: "Looking for an AEO agency, AEO consulting or affordable AEO services? Every plan includes the AEO work described here, from $150 a month.",
    gb: "Looking for an AEO agency or an answer engine optimisation agency in the UK? Every plan includes the AEO work described here.",
  },
  geo: {
    root: "Some call it GEO services or LLM SEO. Whatever the name, a generative engine optimization agency should do the work described here.",
    us: "Some call it GEO services or LLM SEO. Whatever the name, a generative engine optimization agency or GEO company should do the work described here.",
    gb: "Some UK clients look for a GEO agency, generative engine optimisation services or a ChatGPT SEO agency. The work described here covers all three.",
    ca: "Some call it GEO services or LLM SEO. Whatever the name, a generative engine optimization agency should do the work described here.",
  },
};

const MORE_FAQ = {
  hub: [
    { q: "Do I still need normal SEO?", a: "Yes. AI tools lean on pages that search engines can crawl and trust, so SEO is the base that AI search builds on. Our plans include both." },
    { q: "My clicks from Google fell after AI Overviews appeared. Can AI SEO help?", a: "It can help you be the source the AI Overview quotes, which brings back some visits and puts your name in front of buyers. We track both clicks and AI mentions so you can see what changes." },
  ],
  aeo: [
    { q: "Do I need new content for AEO?", a: "Usually not at first. Most AEO work rewrites the service, pricing and FAQ pages you already have so they answer questions directly. New pages come later, only where buyers ask a question none of your pages answer." },
    { q: "Do I need different content for each AI tool?", a: "No. A page with a clear answer, plain facts and open crawler access works for Google, ChatGPT, Perplexity and Copilot alike." },
    { q: "Will AEO hurt my Google rankings?", a: "No. Answer-first pages with clear headings are what Google recommends for people as well, so the same changes help normal rankings." },
  ],
  geo: [
    { q: "Do we need new content for GEO?", a: "Not always. We start with the pages you have and your profiles on other sites. New content comes where buyers ask questions that nothing on your site answers." },
    { q: "Which AI platforms do you optimize for?", a: "Google AI Overviews and AI Mode, ChatGPT, Gemini, Perplexity and Microsoft Copilot. Each finds its sources differently, so the audit checks each one." },
    { q: "Can you find out why AI tools leave us out or get our facts wrong?", a: "Yes. The audit shows which sources the AI answers rely on and where your details are missing or out of date, and the monthly work fixes what we can control." },
  ],
};

function enrich(type, m, page) {
  const secs = [...page.sections];
  const def = { ...secs[1], after: [...(Array.isArray(secs[1].after) ? secs[1].after : secs[1].after ? [secs[1].after] : []), KW_LINE[type][m]] };
  secs[1] = def;
  secs.splice(2, 0, signsSection(type));
  const auditAt = secs.findIndex((x) => x.h2.startsWith("What is in the AI visibility audit"));
  secs.splice(auditAt, 0, platformsSection());
  if (type !== "geo") secs.splice(auditAt + 2, 0, measureSection());
  secs.push(chooseSection(type, m));
  const faq = [...page.faq, ...MORE_FAQ[type]];
  return { ...page, sections: secs, faq };
}

const BUILDERS = { hub, aeo, geo };

export const AI_PAGES = Object.entries(AI_PATHS).flatMap(([type, paths]) =>
  Object.entries(paths).map(([m, path]) => {
    let page = enrich(type, m, BUILDERS[type](m));
    if (m === "gb") page = gb(page);
    return {
      ...page,
      path,
      market: m,
      aiType: type,
      hreflang: MK[m].hreflang,
      ogLocale: MK[m].ogLocale,
      country: MK[m].country,
      heroImage: "/img/seo-dashboard.webp",
      draft: true,
      buildSchema,
    };
  }),
);
