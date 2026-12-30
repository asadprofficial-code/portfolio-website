// Team pages: /team (worldwide), /en-gb/team, /en-us/team and /en-ca/team (30 Dec 2026).
// No Swedish team page: Asad asked for the English country versions only.
// Only facts that are already on the site: names, roles, photos and what each person does
// (About pages, Swedish Om oss and Kontakta oss). No years, credentials or client results.

const LINKEDIN_ASAD = "https://www.linkedin.com/in/asad-amin-8544b2397/";

// The same two people on every country version. key is used for the #anchor and the Person @id.
const PEOPLE_EN = [
  {
    key: "asad-amin",
    name: "Asad Amin",
    role: "Founder, web design and content",
    image: "/img/asad-amin.webp",
    linkedin: LINKEDIN_ASAD,
    owner: true,
    text: "Builds websites and writes content made for Google and for customers. Your main contact from the first call to launch.",
    doesTitle: "What Asad does for you",
    does: [
      "Builds new websites and online stores.",
      "Writes the content for your website pages.",
      "Answers questions about price, agreements and working together.",
      "Stays your main contact from the first call to launch.",
    ],
    knowsAbout: ["Web design", "Web development", "SEO content writing", "Search engine optimization (SEO)", "Answer engine optimization (AEO)", "Generative engine optimization (GEO)"],
  },
  {
    key: "aqsa",
    name: "Aqsa",
    role: "Co-founder, SEO",
    image: "/img/AQSA.webp",
    owner: true,
    text: "Leads SEO audits, technical SEO and site structure, so that websites are easy for Google to understand.",
    doesTitle: "What Aqsa does for you",
    does: [
      "Leads SEO audits.",
      "Handles technical SEO and site structure.",
      "Runs ongoing SEO and local SEO.",
    ],
    knowsAbout: ["Search engine optimization (SEO)", "SEO audits", "Technical SEO", "Local SEO"],
  },
];

const MARKETS = {
  "/team": {
    hreflang: "en",
    ogLocale: "en_US",
    home: "",
    metaTitle: "Our Team: The SEO, AEO and GEO Team Behind Your Site",
    metaDescription:
      "Meet Asad Amin and Aqsa, the owners of our SEO, AEO and GEO agency: who does what for your Google and AI search visibility, and how to reach us.",
    clients: "clients around the world",
    date: "December 30, 2026",
    seo: "/seo-services-for-small-business",
    web: "/small-business-web-design",
  },
  "/en-gb/team": {
    hreflang: "en-GB",
    ogLocale: "en_GB",
    home: "/en-gb",
    metaTitle: "Our Team: SEO, AEO and GEO for UK Businesses",
    metaDescription:
      "Meet Asad Amin and Aqsa, the owners of the SEO, AEO and GEO agency UK businesses work with: who does what and how to reach us.",
    clients: "clients across the UK and in Sweden",
    date: "30 December 2026",
    seo: "/en-gb/seo-services-for-small-business",
    web: "/en-gb/small-business-website-design",
  },
  "/en-us/team": {
    hreflang: "en-US",
    ogLocale: "en_US",
    home: "/en-us",
    metaTitle: "Our Team: SEO, AEO and GEO for US Businesses",
    metaDescription:
      "Meet Asad Amin and Aqsa, the owners of the SEO, AEO and GEO agency US businesses work with: who does what and how to reach us.",
    clients: "clients across the United States and in Sweden",
    date: "December 30, 2026",
    seo: "/en-us/seo-services-for-small-business",
    web: "/en-us/small-business-web-design-services",
  },
  "/en-ca/team": {
    hreflang: "en-CA",
    ogLocale: "en_CA",
    home: "/en-ca",
    metaTitle: "Our Team: SEO, AEO and GEO for Canadian Businesses",
    metaDescription:
      "Meet Asad Amin and Aqsa, the owners of the SEO, AEO and GEO agency Canadian businesses work with: who does what and how to reach us.",
    clients: "clients across Canada and in Sweden",
    date: "December 30, 2026",
    seo: "/en-ca/seo-services-for-small-business",
    web: "/en-ca/small-business-web-design",
  },
};

function build(path) {
  const m = MARKETS[path];
  const h = m.home;
  return {
    path,
    lang: "en",
    hreflang: m.hreflang,
    ogLocale: m.ogLocale,
    metaTitle: m.metaTitle,
    metaDescription: m.metaDescription,
    heroImage: "/img/about-hero.webp",
    h1: "Meet the Team Behind Your SEO, AEO and GEO",
    tagline: "Two owners, one small agency: SEO for Google and AI search for tools like ChatGPT.",
    intro: `We are a small SEO agency owned and run by Asad Amin and Aqsa. We help businesses get found on Google and in AI search such as Google AI Overviews and ChatGPT, and we build the websites behind it. We work remotely with ${m.clients}, and every meeting takes place by video call.`,
    ctaLabel: "Contact the team",
    teamTitle: "Meet our team",
    teamLead: "Asad Amin and Aqsa own and run the agency together. You talk directly with the people who do the work.",
    slots: 4,
    ownerLabel: "Owner",
    emptyName: "Team member",
    emptyRole: "Details coming soon",
    people: PEOPLE_EN,
    facts: [
      ["Owners", "Asad Amin (founder) and Aqsa (co-founder)"],
      ["Services", "SEO, AEO, GEO and web design"],
      ["Platforms", "WordPress, Shopify, WooCommerce and Next.js"],
      ["Languages", "English and Swedish"],
      ["How we work", "Remotely, with meetings by video call"],
      ["Reply time", "Within one business day"],
    ],
    updated: m.date,
    dateModified: "2026-12-30",
    linkedinLabel: "LinkedIn",
    sections: [
      {
        h2: "What does our team do for your SEO and AI search?",
        body: [
          "We help your business show up when customers search on Google and when they ask AI tools such as Google AI Overviews, ChatGPT and Perplexity. Answer engine optimization (AEO) and generative engine optimization (GEO) build on SEO, so they are part of every plan rather than a separate product.",
        ],
        bullets: [
          `SEO: [SEO audits](${h}/seo-audit-services), technical SEO, on-page fixes and content.`,
          "AEO: answer-first pages and FAQs that AI tools can read and quote.",
          "GEO: clear facts, schema and the same business details everywhere, so AI assistants describe your business correctly.",
          `Web design: [websites](${m.web}) built to rank, on WordPress, Shopify, WooCommerce and Next.js.`,
        ],
      },
      {
        h2: "Who should you contact about what?",
        body: [`One email reaches both of us. If you want to know who will handle your request:`],
        bullets: [
          `A new website, a redesign or an online store: Asad Amin. See [web design](${m.web}).`,
          `An SEO audit, ongoing SEO or local SEO: Aqsa. See [SEO services](${m.seo}).`,
          `Anything else, such as price, agreements or working together: Asad Amin. See our [pricing](${h}/pricing).`,
        ],
      },
      {
        h2: "How do we work with you?",
        bullets: [
          "Remotely, with meetings by video call.",
          "A written quote in your currency before any work starts.",
          "The same contact person from the first call to the monthly report.",
          "Plans prioritized by impact, explained in plain English.",
          "Replies within one business day.",
        ],
      },
      {
        h2: "Which platforms and languages do we work with?",
        body: [
          "We build and optimize websites on WordPress, Shopify, WooCommerce and Next.js.",
          `We work in English and Swedish. See [our work](${h}/our-work) for projects we have worked on, or read more [about us](${h}/about).`,
        ],
      },
    ],
    faq: [
      { q: "Who will I talk to?", a: "You talk directly with the people who do the work, not with a salesperson." },
      { q: "Do you help businesses show up in AI search like ChatGPT?", a: "Yes. AEO and GEO are part of every SEO plan. We write answer-first pages and FAQs, add schema and keep your business details consistent, then check how AI tools describe your business." },
      { q: "Can you guarantee that ChatGPT will recommend us?", a: "No. Nobody controls what AI tools say. We make your site clear, accurate and easy to quote, and we check regularly how AI tools describe you." },
      { q: "Where are you based?", a: "We are an international team that works remotely. All meetings take place by video call." },
      { q: "How quickly do you reply?", a: "Within one business day, usually with a suggested time for a short video call." },
    ],
    faqTitle: "Frequently asked questions",
    contactTitle: "Talk to the team",
    contactLead: "Email us about your website and what you want to achieve. We will reply within one business day.",
    contactHref: `${h}/contact`,
    contactLabel: "Contact us",
    mailSubject: "Hello",
    supportTitle: "Want to work with us?",
  };
}

// UK English spelling for the /en-gb page.
const gb = (p) => JSON.parse(JSON.stringify(p).replace(/optimiz/g, "optimis").replace(/prioritiz/g, "prioritis"));

export const TEAM_PAGES = Object.keys(MARKETS).map((path) => (path === "/en-gb/team" ? gb(build(path)) : build(path)));

export const getTeamPage = (path) => TEAM_PAGES.find((p) => p.path === path);
