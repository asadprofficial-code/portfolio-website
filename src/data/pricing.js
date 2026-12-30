// Pricing pages for the worldwide root, UK, US and Canada (30 Dec 2026).
// Prices are Asad's own, by project size, in US dollars. The SEO audit has no separate price:
// it is part of every plan. One-off work (a single page, a rewrite, a migration) is quoted per job.
// Change the numbers in PLANS and every pricing page updates.

// AI SEO hub per pricing page (src/data/aiSearch.js; kept here to avoid a circular import).
const AI_HUB = { "/pricing": "/ai-seo-services", "/en-gb/pricing": "/en-gb/ai-seo-agency", "/en-us/pricing": "/en-us/ai-seo-services", "/en-ca/pricing": "/en-ca/ai-seo-agency" };

export const PLANS = [
  {
    name: "Small project",
    size: "1 to 10 pages",
    min: 150,
    max: 250,
    price: "$150 to $250",
    fit: "Local businesses and simple service websites",
    includes: [
      "Full SEO audit in the first month",
      "On-page fixes on every page",
      "Google Business Profile optimization",
      "Monthly report",
    ],
  },
  {
    name: "Medium project",
    size: "10 to 50 pages",
    min: 250,
    max: 400,
    price: "$250 to $400",
    fit: "Growing service businesses and company websites",
    includes: [
      "Full SEO audit in the first month",
      "Technical and on-page fixes",
      "Keyword plan for your main services",
      "New or improved content each month",
      "Monthly report",
    ],
  },
  {
    name: "Large project",
    size: "50 to 200 pages",
    min: 400,
    max: 700,
    price: "$400 to $700",
    fit: "Multi-location businesses, SaaS and content websites",
    includes: [
      "Full SEO audit in the first month",
      "Technical SEO and site structure",
      "Content for your priority pages",
      "Internal linking plan",
      "Monthly report with next steps",
    ],
  },
  {
    name: "Very large project",
    size: "200+ pages",
    min: 700,
    max: 1200,
    price: "$700 to $1,200+",
    fit: "Large catalogs, directories and big company websites",
    includes: [
      "Full SEO audit in the first month",
      "Crawl and indexing work at scale",
      "Fixes made once in templates for whole sections",
      "Content and internal links section by section",
      "Monthly report with next steps",
    ],
  },
];

const MARKETS = {
  "/pricing": {
    hreflang: "en",
    ogLocale: "en_US",
    country: null,
    home: "",
    metaTitle: "SEO Pricing: Monthly SEO Plans by Project Size",
    metaDescription:
      "SEO pricing by project size: monthly plans from $150 to $1,200+, with the SEO audit, AI search (AEO and GEO), content and reports included.",
    h1: "SEO Pricing by Project Size",
    currency: "your currency",
    date: "December 30, 2026",
  },
  "/en-gb/pricing": {
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    home: "/en-gb",
    metaTitle: "SEO Pricing UK: Monthly SEO Plans by Project Size",
    metaDescription:
      "SEO pricing for UK businesses: monthly plans from $150 to $1,200+ by site size, with the SEO audit, AI search (AEO and GEO) and reports included.",
    h1: "SEO Pricing for UK Businesses",
    currency: "GBP",
    date: "30 December 2026",
  },
  "/en-us/pricing": {
    hreflang: "en-US",
    ogLocale: "en_US",
    country: "United States",
    home: "/en-us",
    metaTitle: "SEO Pricing in the US: Monthly SEO Plans by Site Size",
    metaDescription:
      "SEO pricing for US businesses: monthly plans from $150 to $1,200+ by site size, with the SEO audit, AI search (AEO and GEO) and reports included.",
    h1: "SEO Pricing for US Businesses",
    currency: "USD",
    date: "December 30, 2026",
  },
  "/en-ca/pricing": {
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    home: "/en-ca",
    metaTitle: "SEO Pricing in Canada: Monthly SEO Plans by Site Size",
    metaDescription:
      "SEO pricing for Canadian businesses: monthly plans from $150 to $1,200+ by site size, with the SEO audit, AI search (AEO and GEO) and reports included.",
    h1: "SEO Pricing for Canadian Businesses",
    currency: "CAD",
    date: "December 30, 2026",
  },
};

// UK English spelling for the /en-gb page.
const gb = (v) =>
  typeof v === "string"
    ? v.replace(/optimiz/g, "optimis").replace(/catalogs/g, "catalogues").replace(/prioritiz/g, "prioritis")
    : Array.isArray(v)
      ? v.map(gb)
      : v && typeof v === "object"
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "min" || k === "max" ? x : gb(x)]))
        : v;

function build(path) {
  const m = MARKETS[path];
  const h = m.home;
  const page = {
    hreflang: m.hreflang,
    ogLocale: m.ogLocale,
    country: m.country,
    path,
    schemaType: "WebPage",
    metaTitle: m.metaTitle,
    metaDescription: m.metaDescription,
    h1: m.h1,
    tagline: "Monthly SEO plans from $150, priced by the size of your website. The SEO audit and AI search (AEO and GEO) are always included.",
    intro:
      `We price SEO by the size of your project. A ten-page website for a local business needs far less work than a store or directory with hundreds of pages, so the monthly fee follows the number of pages and how much needs fixing. Every plan starts with a full SEO audit in the first month, followed by the fixes it finds and a monthly report. Prices on this page are in US dollars, and you get a written quote in ${m.currency} before any work starts.`,
    heroImage: "/img/services-hero.webp",
    ctaLabel: "Get your SEO quote",
    answer: "SEO with us costs $150 to $1,200+ per month, based on how many pages your website has. Every plan includes a full SEO audit in the first month and AI search optimization (AEO and GEO), so your business can show up on Google and in tools like Google AI Overviews and ChatGPT.",
    facts: [
      ["Monthly price", "$150 to $1,200+ (USD), by website size"],
      ["SEO audit", "Included in the first month, no extra fee"],
      ["AI search (AEO and GEO)", "Included in every plan"],
      ["One-off work", "Fixed price per job"],
      ["Payment", "Monthly in advance; one-off work 50% before and 50% on delivery"],
      ["Quote", `Written, in ${m.currency}, before any work starts`],
      ["Reply time", "Within one business day"],
    ],
    updated: m.date,
    dateModified: "2026-12-30",
    sections: [
      {
        h2: "How much does SEO cost per month?",
        body: [
          "Choose the plan that matches the size of your website. Where your price lands inside the range depends on how competitive your keywords are and how much work the audit finds.",
        ],
        plans: PLANS,
        planCta: { href: "#contact", label: "Get a quote" },
        after: [`All prices are per month in US dollars. The SEO audit is part of every plan, so there is no separate audit fee.`],
      },
      {
        h2: "What is included in every SEO plan?",
        body: ["Every plan includes SEO and AI search work in one monthly fee:"],
        bullets: [
          `A full [SEO audit](${h}/seo-audit-services) in the first month, at no extra cost.`,
          `[Technical SEO](${h}/${path === "/en-ca/pricing" ? "technical-seo-agency" : "technical-seo-services"}) fixes: indexing, speed, redirects, schema and broken links.`,
          "On-page SEO: titles, meta descriptions, headings and internal links.",
          `[Content](${h}/seo-content-writing-services): new pages or rewrites for the keywords that bring you customers.`,
          `Google Business Profile work for businesses that serve local customers.`,
          `AI search: [AEO and GEO](${AI_HUB[path]}) so Google AI Overviews and ChatGPT can quote and name you, with an AI visibility audit in the first month.`,
          "A monthly report in plain English: what we did, what changed, how AI tools describe your business and what comes next.",
        ],
      },
      {
        h2: "What happens in the first month?",
        body: [
          "The first month is for the audit and the most important fixes. We check how Google crawls and indexes your site, which pages rank, where competitors are ahead of you and what is broken. Then we fix the problems with the biggest impact first.",
          "From the second month, the work moves to content, internal links and steady improvements to the pages that bring in enquiries and sales.",
        ],
      },
      {
        h2: "How much does one-off work cost?",
        body: [
          "Not every job needs a monthly plan. Building or rewriting a page, moving a website to a new platform or a new website build is priced as a one-off project. We look at what the job involves and send you a fixed price for it.",
          `See our [web design](${h}/${path === "/en-us/pricing" ? "small-business-web-design-services" : path === "/en-gb/pricing" ? "small-business-website-design" : "small-business-web-design"}) page for what a new website includes.`,
        ],
      },
      {
        h2: "What changes the price within a plan?",
        bullets: [
          "How competitive your keywords and your market are.",
          "The technical condition and platform of your website.",
          "How many pages need new or rewritten content.",
          "Whether you serve one city or several locations.",
        ],
      },
      {
        h2: "How does payment work?",
        bullets: [
          "Monthly SEO plans are paid in advance, at the start of each month.",
          "One-off projects are paid 50% before work starts and 50% when the work is done.",
          "Every project starts with a short written agreement that lists the tasks, timeline and price.",
          `Your written quote is in ${m.currency} and states how taxes apply to your project.`,
        ],
      },
      {
        h2: "Who will do the work?",
        body: [
          `You work directly with the two owners of the agency: [Asad Amin](${h}/asad-amin), our founder, who builds websites and writes content, and [Aqsa](${h}/aqsa), our co-founder, who leads SEO audits and technical SEO. [Meet the team](${h}/team).`,
        ],
      },
      {
        h2: "How do I get started?",
        ordered: true,
        bullets: [
          "Email us your website address and what you want to achieve.",
          "We review your site for free and reply within one business day.",
          "You get a written quote with the plan, tasks and price.",
          "Work starts once you approve the quote and the first payment is made.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the SEO audit included in the price?",
        a: "Yes. Every plan includes a full SEO audit in the first month. There is no separate audit fee.",
      },
      {
        q: "Is AI search optimization (AEO and GEO) included in the price?",
        a: "Yes. Answer engine optimization (AEO) and generative engine optimization (GEO) are part of every plan, not an extra fee. They build on SEO and help Google AI Overviews, ChatGPT and Perplexity find, understand and mention your business.",
      },
      {
        q: "Why does AI search matter for my business?",
        a: "More buyers now ask AI tools such as ChatGPT and Google AI Overviews before they visit a website. A 2025 Ahrefs study of 75,000 brands found that how often a brand is mentioned across the web was the factor most closely linked to showing up in Google AI Overviews. That is why every plan keeps your business details the same on your website, Google Business Profile and directories.",
      },
      {
        q: "Why is each plan a price range and not a fixed number?",
        a: "Two websites of the same size can need very different amounts of work. The audit and your market decide where in the range your price lands, and your written quote gives one fixed monthly figure.",
      },
      {
        q: "Can I pay for one-off work without a monthly plan?",
        a: "Yes. A single page, a rewrite or a website move is quoted as a fixed price project, paid 50% before we start and 50% on delivery.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Most websites see the first changes within a few months, and clear growth usually takes three to six months. Competitive markets take longer.",
      },
      {
        q: "Do I pay anything on top of the monthly fee?",
        a: "Our fee covers our work. Your domain, hosting and any paid plugins or apps are separate and stay in your name.",
      },
      {
        q: "Do you guarantee first place on Google or a mention in ChatGPT?",
        a: "No. Nobody can promise a position on Google or a mention in an AI answer. Each month we show you what we did, what changed in your traffic and enquiries, and how AI tools describe your business.",
      },
    ],
    contactTitle: "Get your SEO quote",
    contactLead:
      "Email us your website address. We will check it for free, tell you which plan fits and send a written quote within one business day.",
    mailSubject: "SEO quote request",
  };
  return m.hreflang === "en-GB" ? gb(page) : page;
}

export const PRICING_PAGES = Object.keys(MARKETS).map(build);
