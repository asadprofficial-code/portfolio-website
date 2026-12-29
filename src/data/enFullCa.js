// Canada pages that match the rest of the Swedish site (27 Dec 2026): SEO for small business, web design,
// pricing, glossary, our work, 2 guides and 3 city pages. Canadian English, CAD. Keywords and SERP checks:
// seo/portfolio/raw/full-set-serp-2026-12-27.md. No prices, reviews or results we cannot show.
import { PROJECTS } from "@/data/projects";

const CA = { hreflang: "en-CA", ogLocale: "en_CA", country: "Canada" };

const contactCa = (title, lead, subject) => ({ contactTitle: title, contactLead: lead, mailSubject: subject });

const workBullets = (projects) =>
  projects.filter((p) => p.show).map((p) => `${p.name} (${p.typeEn || p.type.replace("Sverige", "Sweden")}): ${p.textEn || p.text}`);

export const EN_FULL_CA = [
  {
    ...CA,
    path: "/en-ca/seo-services-for-small-business",
    serviceType: "Search engine optimization",
    metaTitle: "SEO Services for Small Business in Canada",
    metaDescription:
      "SEO services for Canadian small businesses: keyword research, service pages, local SEO, technical fixes and monthly reports, with a written quote in CAD.",
    h1: "SEO Services for Small Businesses in Canada",
    tagline: "Practical SEO for Canadian small businesses that want more calls and enquiries from Google.",
    intro:
      "Our SEO services for small businesses cover what a smaller Canadian company needs to be found on Google: research into what customers search for, pages built for those searches, local SEO, technical fixes and a short monthly report. We work with trades, clinics, consultants and local service businesses from coast to coast, and we explain each step in plain language.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Keyword research based on real Canadian searches.",
      "Service and city pages written to rank and bring enquiries.",
      "Google Business Profile optimization for local searches.",
      "Technical fixes on WordPress, Shopify and custom sites, done by us.",
      "French pages for Quebec customers when your business needs them.",
    ],
    sections: [
      {
        h2: "What do SEO services for small businesses include?",
        body: [
          "For most small businesses, a few pages do most of the work: the homepage, one page for each service and pages for the cities you serve. We find the searches with buying intent, match each one to the right page and fix anything that stops Google from ranking it.",
          "We do not sell hour bundles or bulk links. Every task in your plan is tied to a keyword, a page or a technical issue you can see.",
        ],
      },
      {
        h2: "Is SEO worth it for a small Canadian business?",
        body: [
          "People searching for a service are usually ready to hire someone. Ranking for those searches brings enquiries every month without paying per click. In many Canadian cities, local results are less crowded than in large US markets, so focused service pages can win sooner.",
          "SEO still takes time, usually several months, so it works best alongside your other marketing.",
        ],
      },
      {
        h2: "What happens in the first months?",
        table: {
          head: ["Stage", "Work", "Outcome"],
          rows: [
            ["Month 1", "Audit, keyword research and page plan", "A prioritized list of pages and fixes"],
            ["Months 2 to 3", "New or rewritten service pages, technical fixes, local SEO", "Pages that match real searches and load fast"],
            ["Month 4 onward", "New content, internal links, updates and reporting", "Steady growth in clicks and enquiries"],
          ],
        },
      },
      {
        h2: "Do you offer local SEO in Canada?",
        body: [
          "Yes. For businesses that serve a city or region, local SEO is often the quickest win. See our [local SEO company](/en-ca/local-seo-company) page for what is included.",
        ],
      },
      {
        h2: "Can you build or fix our website as well?",
        body: [
          "Yes. We build websites too, so we make the technical changes ourselves. If your site is slow or outdated, start with our [small business web design](/en-ca/small-business-web-design).",
        ],
      },
      {
        h2: "How do we get started?",
        ordered: true,
        body: ["Three steps:"],
        bullets: [
          "Email us your website and the services you want more enquiries for.",
          "We check it for free and reply within one business day.",
          "You get a written plan and a quote in CAD before any work starts.",
        ],
      },
      {"h2": "What SEO mistakes do small business websites make?", "bullets": ["One page for all services, so none can rank on its own.", "US keyword data used for a Canadian market, which hides real local demand.", "A Google Business Profile with the wrong category or missing services.", "Machine-translated French pages that neither rank nor convert.", "Redesigns launched without redirects."]},
      {"h2": "How do you report results?", "body": ["Every month you get a short report: clicks and impressions from Search Console, the pages and searches that grew, enquiries from organic search, what we did and what comes next, in plain language."]},
      {"h2": "Which types of business do we help most?", "body": ["Most clients in Canada are service businesses where one new customer is worth a lot: trades and home services, clinics and therapists, accountants, solicitors and other advisers, cleaning companies, consultants and local studios. We also work with small B2B and software companies. What they share is a website that should bring enquiries but does not yet show up for the searches that matter."]},
      {"h2": "How do you choose which pages to build first?", "body": ["We sort every keyword by three things: how many people search for it, how strong the pages ranking today are, and how likely a searcher is to become a customer. Searches with buying intent and weak competition go first, because they can bring enquiries soonest. Bigger, harder keywords come later, once the site has earned more trust from Google."], "table": {"head": ["Priority", "Typical searches", "Why"], "rows": [["First", "Service plus city, urgent searches", "High intent, often weaker competition"], ["Second", "Service pages without a city", "More volume, more competition"], ["Third", "Guides and questions", "Builds trust and links to service pages"]]}},
    ],
    faq: [
      { q: "How much do SEO services cost for a small business in Canada?", a: "It depends on the number of pages and fixes. You get a written quote in CAD after a free check." },
      { q: "How long does SEO take?", a: "Technical fixes can help within weeks. New pages usually take three to six months." },
      { q: "Do you work with sole proprietors?", a: "Yes. Many clients are owner-operated businesses and small teams." },
      { q: "Is there a long contract?", a: "No. Monthly plans can end at the end of any month." },
      { q: "Can you guarantee first place on Google?", a: "No one can honestly guarantee rankings. We focus on the work that moves rankings and enquiries." },
      { q: "Do you work in every province?", a: "Yes. We work remotely with businesses across Canada." },
    ],
    ...contactCa(
      "Get a free SEO check",
      "Email us your website and the services you want to rank for. We will reply within one business day with what we would fix first. It is free.",
      "Free SEO check (Canada small business)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/small-business-web-design",
    serviceType: "Website design",
    metaTitle: "Small Business Web Design in Canada",
    metaDescription:
      "Small business web design in Canada: fast, mobile-friendly websites on WordPress, Shopify or custom code, built with SEO and bilingual options from day one.",
    h1: "Small Business Web Design in Canada",
    tagline: "Websites for Canadian small businesses that load fast, look professional and are built to rank.",
    intro:
      "We design and build websites for small businesses across Canada: service companies, trades, clinics, consultants and online stores. Every site is mobile-friendly, fast and set up for SEO from day one, and we can add French pages when you serve Quebec or other French-speaking customers. You get a site you can update yourself and clear explanations at every step.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Ask for a quote",
    bullets: [
      "Custom design on WordPress with Elementor, Shopify or hand-coded sites.",
      "Mobile-first layouts that pass Core Web Vitals.",
      "Service pages, forms and clear calls to action.",
      "SEO built in: titles, headings, schema, sitemap and redirects.",
      "English and French versions with correct hreflang when you need them.",
    ],
    sections: [
      {
        h2: "What does a small business website need?",
        body: [
          "Most small business websites need a focused set of pages: a homepage, one page per main service, an about page, a contact page with a form and a privacy policy. Each page should answer what customers want to know before they get in touch.",
          "Service pages matter most for Google and for enquiries, so we write or edit them around what your customers search for.",
        ],
      },
      {
        h2: "Which platform is right for a Canadian small business?",
        table: {
          head: ["Platform", "Best for", "Keep in mind"],
          rows: [
            ["WordPress with Elementor", "Service businesses that want to edit pages themselves", "Flexible; needs updates and good hosting"],
            ["Shopify", "Businesses that sell products online", "Hosting and payments included; monthly fees and apps"],
            ["Custom code (for example Next.js)", "Sites where speed and control matter most", "Very fast and secure; edits usually need a developer"],
          ],
        },
      },
      {
        h2: "Do you build bilingual English and French websites?",
        body: [
          "Yes. If you serve customers in Quebec or across bilingual markets, we can build separate English and French pages with their own URLs and hreflang tags, so Google shows the right language. French content should be written for French searches, not just translated word for word, and it may also be required for your business under Quebec's language rules.",
        ],
      },
      {
        h2: "How does a website project work?",
        ordered: true,
        body: ["A typical project:"],
        bullets: [
          "A call or email about your business, customers and goals.",
          "A page plan and a fixed written quote in CAD.",
          "Homepage and one service page designed for your approval.",
          "Full build, content and mobile testing.",
          "Launch, redirects, Search Console setup and a short training session.",
        ],
      },
      {
        h2: "What happens after launch?",
        body: [
          "You can update the site yourself or ask us for changes. Many clients continue with [SEO services](/en-ca/seo-services-for-small-business) once the site is live.",
        ],
      },
      {"h2": "What does every website we build include?", "bullets": ["A page plan based on Canadian keyword research.", "Mobile-first design tested on real phones.", "Contact forms, click-to-call numbers and clear calls to action.", "Structured data for your business and services.", "A privacy policy that follows Canadian privacy rules.", "Google Search Console and Analytics set up at launch.", "A short training session so you can edit the site yourself."]},
      {"h2": "How do you make a small business website fast?", "bullets": ["A light theme or custom code instead of a heavy page builder template.", "Images compressed and served in modern formats at the right size.", "Only the plugins or apps the site really needs.", "Good hosting close to your customers, with caching.", "Fonts and scripts loaded only where they are used."], "after": ["Speed matters for customers on phones and for Google's Core Web Vitals, so we test every page before launch."]},
      {"h2": "Should you redesign or rebuild your current site?", "body": ["If your current site loads reasonably, ranks for some searches and you can edit it, a redesign of key pages is often enough. If it is slow, hard to update, built on an old theme or missing pages for your main services, a rebuild is usually cheaper over time. We look at your site and Search Console data first and tell you honestly which one we would choose."]},
    ],
    faq: [
      { q: "How much does a small business website cost in Canada?", a: "It depends on pages, platform and whether you need a store or French pages. You get a fixed written quote in CAD." },
      { q: "How long does it take?", a: "A small service website usually takes a few weeks once content is ready." },
      { q: "Can I edit the site myself?", a: "Yes, on WordPress and Shopify. We show you how." },
      { q: "Do you write the content?", a: "We can write or edit it for SEO, or use content you already have." },
      { q: "Will a redesign hurt my rankings?", a: "Not if redirects are done correctly. We map every old URL before launch." },
      { q: "Do you build online stores?", a: "Yes, on Shopify or WooCommerce, as part of web development." },
    ],
    ...contactCa(
      "Ask for a website quote",
      "Email us what your business does, the pages you need and whether you need French pages. We will reply within one business day.",
      "Website quote (Canada)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/pricing",
    schemaType: "WebPage",
    metaTitle: "Website Design Cost and SEO Pricing in Canada",
    metaDescription:
      "What website design and SEO cost for Canadian small businesses: our pricing models, what changes the price and how our written quotes in CAD work.",
    h1: "Website Design Cost and SEO Pricing in Canada",
    tagline: "How we price websites and SEO, and what makes a project cost more or less.",
    intro:
      "Website design cost and SEO pricing depend on how much work your business needs. We do not publish a fixed price list, because a five-page site for a local trade and a bilingual site for a multi-location clinic are very different projects. Every client gets a free check and a written quote in CAD before any work starts. Here is how our pricing works.",
    heroImage: "/img/services-hero.webp",
    ctaLabel: "Get a free quote",
    sections: [
      {
        h2: "What affects website design cost?",
        bullets: [
          "The number of pages and how much content we write.",
          "The platform: WordPress, Shopify or custom code.",
          "Whether you need an online store, bookings or integrations.",
          "English only, or English and French versions.",
          "How many design rounds you want before the build starts.",
        ],
        after: ["Our website quotes are fixed: we agree pages and features in writing, and the price only changes if you ask for more."],
      },
      {
        h2: "How is SEO priced?",
        table: {
          head: ["Pricing model", "How it works", "Best for"],
          rows: [
            ["Monthly plan", "A fixed monthly fee for an agreed scope", "Ongoing SEO that builds over months"],
            ["Project", "A fixed price for a defined job", "An SEO audit, a migration or page rewrites"],
            ["Hourly", "Billed by the hour", "Advice calls and small fixes"],
          ],
        },
      },
      {
        h2: "What affects the cost of SEO?",
        bullets: [
          "How competitive your keywords are in your city or province.",
          "How many pages need writing or rewriting.",
          "The technical condition of your website.",
          "One location or several cities, in one or two languages.",
          "How much reporting you want.",
        ],
      },
      {
        h2: "What costs come on top?",
        table: {
          head: ["Cost", "Who pays", "Notes"],
          rows: [
            ["Domain name (.ca or .com)", "You, yearly", "Registered in your name so you always own it"],
            ["Hosting", "You, monthly or yearly", "Included with Shopify; chosen with you for WordPress"],
            ["Premium plugins or apps", "You, if needed", "Only when they are worth it"],
            ["Sales tax", "As stated on the quote", "GST or HST depending on the situation"],
          ],
        },
      },
      {
        h2: "How do our quotes work?",
        ordered: true,
        body: ["Every project starts the same way:"],
        bullets: [
          "Email us your website or describe what you need.",
          "We check it for free and reply within one business day.",
          "You get a written quote in CAD with tasks, timeline and price.",
          "Work starts only after you approve it.",
        ],
      },
    ],
    faq: [
      { q: "Why are there no fixed prices here?", a: "Because the right amount of work varies a lot. A written quote after a free check is fairer than a package that does not fit." },
      { q: "Do your quotes include GST or HST?", a: "Each quote states clearly how sales tax applies to your project." },
      { q: "Is there a long SEO contract?", a: "No. Monthly plans can end at the end of any month." },
      { q: "Do I own my site and domain?", a: "Yes. The domain is in your name and the site is yours once it is paid for." },
      { q: "Can I start with a small budget?", a: "Yes. A one-off audit or a single service page is a good start." },
    ],
    ...contactCa(
      "Get a free quote",
      "Email us your website or describe the site you need. We will reply within one business day with questions or a first estimate in CAD.",
      "Quote request (Canada)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/seo-glossary",
    schemaType: "DefinedTermSet",
    metaTitle: "SEO Terms Explained: A Plain-Language SEO Glossary",
    metaDescription:
      "SEO terms explained for Canadian business owners: keyword, SERP, backlink, CTR, indexing, canonical tag, hreflang, Core Web Vitals and more.",
    h1: "SEO Terms Explained: A Plain-Language Glossary",
    tagline: "The SEO terms you will see in reports and proposals, explained in a sentence or two.",
    intro:
      "SEO comes with its own vocabulary. This glossary explains the terms Canadian business owners see most often in SEO reports and agency proposals, in plain language, including a few that matter more in a bilingual country.",
    heroImage: "/img/content-writing-workspace.webp",
    ctaLabel: "Ask us a question",
    sections: [
      { h2: "What is a keyword?", body: ["The word or phrase people type into Google, such as \"plumber Calgary\". Each important page should target one main keyword."] },
      { h2: "What is a SERP?", body: ["The search engine results page: ads, the local map pack and organic results shown after a search."] },
      { h2: "What is organic traffic?", body: ["Visitors who come from unpaid search results rather than ads."] },
      { h2: "What is a backlink?", body: ["A link from another site to yours. Relevant links from trusted Canadian and industry sites help your pages rank."] },
      { h2: "What is CTR?", body: ["Click-through rate: the share of people who click your result after seeing it. 500 impressions and 20 clicks means a 4% CTR."] },
      { h2: "What is indexing?", body: ["Google storing a page so it can appear in results. A page that is not indexed cannot rank."] },
      { h2: "What is a canonical tag?", body: ["Code that tells Google which URL is the main version when several URLs show the same content."] },
      { h2: "What is hreflang?", body: ["A tag that tells Google which language and country a page is for, such as en-CA or fr-CA, so English and French visitors see the right version."] },
      { h2: "What is alt text?", body: ["A short description of an image that helps screen reader users and search engines."] },
      { h2: "What is a nofollow link?", body: ["A link marked so it passes no ranking value. Paid links should be marked sponsored."] },
      { h2: "What are Core Web Vitals?", body: ["Google's metrics for loading speed, responsiveness and visual stability on real devices."] },
      { h2: "What is the local pack?", body: ["The map with three businesses Google shows for local searches. See our [local SEO company](/en-ca/local-seo-company) page."] },
      { h2: "What is an SEO audit?", body: ["A review of a site's technical health, content and links that ends with a prioritized fix list. See our [SEO audit services](/en-ca/seo-audit-services)."] },
      { h2: "What is search intent?", body: ["The goal behind a search: to learn, compare or buy. A page ranks best when it matches that goal."] },
      { h2: "What is AEO?", body: ["Answer engine optimization: making your pages easy for answer engines such as Google AI Overviews, ChatGPT and Perplexity to read and quote. It relies on clear answers, FAQs and structured data."] },
      { h2: "What is GEO?", body: ["Generative engine optimization: helping AI tools that write their own answers mention, describe and link to your business correctly. It builds on SEO with clear facts, consistent business details and content worth citing."] },
      { h2: "What are Google AI Overviews?", body: ["The AI-written summaries Google shows above some search results, with links to the pages it used. Pages that rank well and answer the question clearly are more likely to be linked."] },
    ],
    faq: [
      { q: "What does SEO stand for?", a: "Search engine optimization: improving a website so it ranks higher in unpaid search results." },
      { q: "What is the difference between SEO and PPC?", a: "SEO earns unpaid traffic; PPC means paying for each ad click." },
      { q: "Where can I see my CTR and rankings?", a: "In Google Search Console, under Performance." },
    ],
    ...contactCa(
      "Have a question about your SEO report?",
      "Email us the report or the term. We will explain it in plain language, free.",
      "SEO question (Canada)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/our-work",
    schemaType: "CollectionPage",
    metaTitle: "Our Work: Websites and SEO Projects for Canadian Clients",
    metaDescription:
      "Websites, online stores and SEO projects we have worked on, and what we now do for Canadian businesses: SEO, local SEO and web design.",
    h1: "Our Work: Websites and SEO Projects",
    tagline: "Real projects we have built or worked on. Visit the live sites to see them.",
    intro:
      "These are websites, online stores and SEO projects we have worked on for clients in several countries. We only list real projects and do not publish figures we cannot support. If you would like details about a project like yours, ask us.",
    heroImage: "/img/portfolio-hero.webp",
    ctaLabel: "Talk about your project",
    sections: [
      { h2: "Which projects have we worked on?", bullets: workBullets(PROJECTS) },
      {
        h2: "What do we do for Canadian businesses?",
        body: [
          "For Canadian clients we offer [SEO for small businesses](/en-ca/seo-services-for-small-business), [local SEO](/en-ca/local-seo-company), [technical SEO](/en-ca/technical-seo-agency), [content writing](/en-ca/seo-content-writing-services), [SaaS SEO](/en-ca/saas-seo-consultant) and [web design](/en-ca/small-business-web-design), in English and, when needed, French.",
        ],
      },
    ],
    faq: [
      { q: "Can I speak with a past client?", a: "Ask us and we will check whether a client in a similar field is happy to talk." },
      { q: "Why are some projects in Sweden?", a: "We started with Swedish clients and now also work with businesses in Canada, the UK and the US." },
    ],
    ...contactCa(
      "Talk about your project",
      "Email us what you need and a link to your current site, if you have one. We will reply within one business day.",
      "Project enquiry (Canada)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/guides/seo-checklist",
    schemaType: "Article",
    metaTitle: "SEO Checklist for Small Business Websites in Canada",
    metaDescription:
      "An SEO checklist for Canadian small business websites: setup, keywords, on-page SEO, technical checks, local SEO, English and French pages and monthly reviews.",
    h1: "SEO Checklist for Canadian Small Business Websites",
    tagline: "Work through these checks in order to cover what most small business sites miss.",
    intro:
      "This checklist covers the SEO steps that matter most for a small business website in Canada, in the order we work through them with clients, including the extra checks for businesses with English and French pages.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    sections: [
      {
        h2: "What should you set up first?",
        bullets: [
          "Verify your site in Google Search Console and submit your sitemap.",
          "Set up Google Analytics 4 and track enquiries as key events.",
          "Make sure the site uses HTTPS and only one version loads.",
          "Create or claim your Google Business Profile if you serve local customers.",
        ],
      },
      {
        h2: "How do you choose keywords?",
        bullets: [
          "List every service and every city you serve.",
          "Check Canadian search volume, not US numbers, in a keyword tool.",
          "Search each keyword on Google.ca and note what ranks.",
          "Give each page one main keyword; never target the same keyword twice.",
        ],
      },
      {
        h2: "What does every page need?",
        table: {
          head: ["Element", "Check"],
          rows: [
            ["Title tag", "Main keyword near the start, about 60 characters or less"],
            ["Meta description", "A clear reason to click, about 155 characters or less"],
            ["H1", "One per page"],
            ["Headings", "Customer questions, answered right below"],
            ["Images", "Compressed, with alt text"],
            ["Internal links", "To related services and from the homepage"],
            ["Call to action", "Phone, form or email on every page"],
          ],
        },
      },
      {
        h2: "Which technical checks matter most?",
        bullets: [
          "Fast pages on mobile that pass Core Web Vitals.",
          "No important page blocked by robots.txt or noindex.",
          "301 redirects from old URLs.",
          "No broken internal links or redirect chains.",
          "Structured data for your business and services.",
        ],
        after: ["Need help? Our [technical SEO agency](/en-ca/technical-seo-agency) page explains what we fix."],
      },
      {
        h2: "What extra checks apply to English and French sites?",
        bullets: [
          "Separate URLs for each language, such as /en/ and /fr/.",
          "hreflang tags between matching English and French pages.",
          "French keywords researched in French, not translated.",
          "A language switcher that links to the matching page, not the homepage.",
        ],
      },
      {
        h2: "What should you review every month?",
        bullets: [
          "Clicks, impressions and positions in Search Console.",
          "New pages that are not indexed.",
          "Pages with many impressions and a low CTR.",
          "Enquiries from organic search in Analytics.",
        ],
      },
      {"h2": "How do you check your Google Business Profile?", "bullets": ["The primary category matches your main service.", "All services and service areas are listed.", "Opening hours, phone number and website link are correct.", "Real photos of your work, team and premises are uploaded.", "You ask happy customers for reviews and reply to every review.", "Name, address and phone match your website and main directories."]},
      {"h2": "How do you plan content after the basics?", "body": ["Once each service has its own page, list the questions customers ask before they buy: price, time, process, comparisons and problems. Answer each one either on the right service page or in a short guide that links back to it. Write the answer first, then the detail, so readers and AI search tools can use it."]},
      {"h2": "Which tools help with this checklist?", "table": {"head": ["Tool", "Use"], "rows": [["Google Search Console", "Indexing, clicks, impressions and errors"], ["Google Analytics 4", "Visitors and enquiries"], ["PageSpeed Insights", "Speed and Core Web Vitals"], ["Google Business Profile", "Local search and reviews"], ["Semrush or Ahrefs (set to Canada)", "Keyword volumes and competitors"]]}},
    ],
    faq: [
      { q: "How long does this take?", a: "Setup and on-page checks take a few days for a small site. Content and local SEO are ongoing." },
      { q: "Do I need paid tools?", a: "No. Google's free tools cover most of this list." },
      { q: "Can you do it for me?", a: "Yes. Our SEO services for small businesses cover every item on this list." },
    ],
    ...contactCa(
      "Want us to check your site against this list?",
      "Email us your website address. We will reply within one business day with the three most important fixes.",
      "SEO checklist review (Canada)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/guides/how-to-build-a-website-for-a-small-business",
    schemaType: "Article",
    metaTitle: "How to Build a Website for a Small Business in Canada",
    metaDescription:
      "How to build a small business website in Canada: goals, .ca domain, platform, pages, content, PIPEDA and CASL, French pages, SEO basics and launch.",
    h1: "How to Build a Website for a Small Business in Canada",
    tagline: "The steps that take a Canadian small business website from idea to launch.",
    intro:
      "A few early decisions decide whether a small business website brings enquiries or just sits there. This guide covers each step in order, with the Canadian rules to keep in mind and the SEO basics to build in from the start.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Ask for a quote",
    sections: [
      {
        h2: "What are the steps?",
        ordered: true,
        body: ["Follow these eight steps:"],
        bullets: [
          "Decide what the site must do: calls, form enquiries, bookings or sales.",
          "Register a domain in your name, often a .ca for Canadian customers.",
          "Choose a platform: WordPress, Shopify, a site builder or custom code.",
          "Plan the pages: home, one per service, about, contact and privacy policy.",
          "Decide whether you need French pages, and plan them as separate pages.",
          "Write content around what your customers search for.",
          "Design mobile-first and keep the site fast.",
          "Launch, connect Search Console and confirm pages are indexed.",
        ],
      },
      {
        h2: "Which pages does a small business website need?",
        table: {
          head: ["Page", "Purpose"],
          rows: [
            ["Homepage", "What you do, where and for whom, with a clear call to action"],
            ["Service pages", "One per main service, each with its own keyword"],
            ["About", "Who runs the business and why customers can trust it"],
            ["Contact", "Phone, email, form and service area"],
            ["Privacy policy", "How you handle personal information"],
          ],
        },
      },
      {
        h2: "Which Canadian rules apply to a business website?",
        bullets: [
          "PIPEDA, and provincial laws such as Quebec's Law 25: explain what personal information you collect and why.",
          "CASL: get consent before sending commercial emails to your contacts.",
          "Quebec's French language rules if you do business with customers in Quebec.",
          "Clear prices and terms if you sell online.",
        ],
        after: ["This is general information, not legal advice. Check the Office of the Privacy Commissioner of Canada or a qualified adviser for your case."],
      },
      {
        h2: "How do you make the site easy to find on Google?",
        body: [
          "Choose one main keyword per page, use it in the title and H1, answer customer questions and link service pages from the homepage. Our [SEO checklist](/en-ca/guides/seo-checklist) lists every check in order.",
        ],
      },
      {
        h2: "What are the most common mistakes?",
        bullets: [
          "One page for all services instead of one per service.",
          "Machine-translated French pages.",
          "No visible phone number or form on mobile.",
          "Heavy themes and too many plugins.",
          "Launching a redesign without redirects.",
        ],
      },
      {"h2": "How much time does it take to build a small business website?", "body": ["Planning and content usually take longer than the build itself. A small service website with five to ten pages often takes a few weeks from first plan to launch when content is ready, and longer if text and photos still need to be written or taken. Online stores and sites with bookings or integrations take more time."]},
      {"h2": "What should you prepare before you start?", "bullets": ["A list of every service you want customers to find.", "The towns, cities or regions you serve.", "Real photos of your work, team or premises.", "Proof you can show: years in business, certifications, real reviews you have permission to use.", "A budget in CAD for the build and for yearly costs such as domain and hosting.", "A decision on whether you need French pages for customers in Quebec or elsewhere."]},
      {"h2": "How do you keep the website working after launch?", "bullets": ["Update the platform, theme and plugins regularly, with backups.", "Check Search Console monthly for errors and pages that drop out of the index.", "Add new pages when you add services or areas.", "Refresh old pages with new photos, prices and answers.", "Test the contact form every month so no enquiry is lost."]},
    ],
    faq: [
      { q: "Should I build my website myself?", a: "A site builder works for a very simple site. If the site must bring enquiries from Google, plan it with SEO in mind." },
      { q: "Do I need a .ca domain?", a: "It is not required, but a .ca can signal to Canadian customers that you are local." },
      { q: "Can you build it for me?", a: "Yes. That is what our small business web design service covers." },
    ],
    ...contactCa(
      "Want us to build it for you?",
      "Email us what your business does and the pages you need. We will reply within one business day.",
      "Small business website (Canada)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/seo-company-toronto",
    serviceType: "Search engine optimization",
    metaTitle: "SEO Company for Toronto Businesses",
    metaDescription:
      "SEO for Toronto businesses: local SEO across the GTA, service and area pages, Google Business Profile, technical fixes and plain-language monthly reports.",
    h1: "SEO Company for Toronto Businesses",
    tagline: "Remote SEO for Toronto and GTA businesses that want more enquiries from local searches.",
    intro:
      "We help Toronto businesses rank for the searches that bring customers, from a trade serving Etobicoke and North York to a clinic in Mississauga. We do not have an office in Toronto; we work remotely, which keeps the budget focused on the work. You get a clear plan, the work done for you and a short monthly report.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Local SEO for Toronto and GTA cities such as Mississauga, Brampton, Vaughan and Markham.",
      "Service pages for searches like \"[your service] Toronto\".",
      "Google Business Profile optimization for the local pack.",
      "Technical SEO so every important page is crawled and indexed.",
      "Monthly reports focused on clicks and enquiries.",
    ],
    sections: [
      {
        h2: "Why is local SEO important in Toronto?",
        body: [
          "Toronto is Canada's largest city and one of its most competitive search markets. Many customers search with a neighbourhood or a GTA city, such as Scarborough, Etobicoke, North York, Mississauga or Markham, rather than Toronto. That gives smaller businesses with focused pages a real chance to rank.",
          "We look at demand for your service across the GTA, see which pages rank today and build the pages that can compete.",
        ],
      },
      {
        h2: "Which areas do we cover?",
        body: [
          "We work with businesses across Toronto and the Greater Toronto Area, including Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Oakville and Pickering. We only create area pages where you really work and have useful local information.",
        ],
      },
      {
        h2: "What does SEO for a Toronto business include?",
        table: {
          head: ["Work", "Why it matters"],
          rows: [
            ["Keyword research for GTA searches", "Find searches with buying intent and realistic competition"],
            ["Service and area pages", "Give every search a page that answers it"],
            ["Google Business Profile", "Appear in the local pack"],
            ["Technical SEO", "Fast, indexable pages on mobile"],
            ["Reporting", "See what changed and what it brought"],
          ],
        },
      },
      {
        h2: "Do you work in other Canadian cities?",
        body: [
          "Yes. We also work with businesses in [Calgary](/en-ca/seo-agency-calgary), and we build websites for Toronto businesses through our [web design Toronto](/en-ca/web-design-toronto) service.",
        ],
      },
      {"h2": "Which Toronto businesses do we work with?", "body": ["Toronto is Canada's financial centre, with Bay Street, a large tech sector, major hospitals and universities, and a construction boom across the GTA. It is also one of the most multilingual cities in the world. Most of our clients are smaller businesses that serve local customers: contractors, clinics, cleaners, real estate teams, accountants and consultants.", "They compete with large agencies' clients for the same searches, and usually win on focused pages and a strong Google Business Profile rather than budget."]},
      {"h2": "Which searches do we target for a Toronto business?", "body": ["We start with searches that show buying intent:"], "bullets": ["Service plus city: \"accountant Toronto\" or \"roofing company Toronto\".", "Service plus neighbourhood or GTA city: \"dentist North York\" or \"plumber Mississauga\".", "Urgent searches such as \"emergency locksmith Toronto\".", "Near me searches, which depend on your Google Business Profile and reviews.", "Searches in other languages, when your customers use them and you can serve them."], "after": ["For every search we check who ranks on Google.ca and whether your site can compete."]},
      {"h2": "What makes a GTA area page useful?", "body": ["Customers in Vaughan or Pickering want to know that you really serve them: travel time, the jobs you do there and how to book. A useful area page answers that and shows real work. Pages that only swap the city name are treated as doorway pages, so we only build them where you genuinely work."]},
      {"h2": "How does a remote SEO partnership work day to day?", "body": ["You get one point of contact, a shared plan and a short call when it helps. We do the research, writing and technical work, send every new page for your approval and publish it once you are happy. Between calls you can email at any time and we reply within one working day.", "Working remotely means there is no office cost in your quote. You pay for research, pages and fixes, priced in CAD before anything starts."]},
      {"h2": "What should you look for when choosing an SEO partner?", "bullets": ["A plan built on keyword research for your own services and areas, not a generic package.", "Clear answers about who does the work and how you will see it.", "No promise of first place on Google, which nobody can honestly make.", "No bulk links or fake reviews, which can harm your site and your Google Business Profile.", "Monthly reporting from Google Search Console and Analytics, not screenshots of rankings alone.", "A notice period you can live with, not a long lock-in."]},
    ],
    faq: [
      { q: "Do you have an office in Toronto?", a: "No. We work remotely with Toronto businesses by email and video call." },
      { q: "How long does local SEO take in Toronto?", a: "Profile and technical fixes can help within weeks. New pages usually take three to six months." },
      { q: "Can you help us appear in the map results?", a: "Yes. We optimize your Google Business Profile, listings and review process." },
      { q: "How much does SEO cost in Toronto?", a: "You get a written quote in CAD after a free check." },
      {"q": "Do you work across the GTA?", "a": "Yes, including Mississauga, Brampton, Vaughan, Markham, Richmond Hill and Oakville."},
      {"q": "What do you need from us to start?", "a": "Access to Search Console, Analytics and Google Business Profile if you have them, plus your services and areas."},
      {"q": "Can you write French pages too?", "a": "Yes, when you have French-speaking customers, as separate pages with their own keywords."},
      {"q": "How do we measure results?", "a": "We track clicks and impressions in Search Console, enquiries in Analytics and calls from your Google Business Profile, month by month."},
    ],
    ...contactCa(
      "Get a free SEO check for your Toronto business",
      "Email us your website and the GTA areas you serve. We will reply within one business day.",
      "Free SEO check (Toronto)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/seo-agency-calgary",
    serviceType: "Search engine optimization",
    metaTitle: "SEO Agency for Calgary Businesses",
    metaDescription:
      "SEO for Calgary businesses: local SEO across Calgary and nearby towns, service pages, Google Business Profile, technical SEO and clear monthly reports.",
    h1: "SEO Agency for Calgary Businesses",
    tagline: "SEO for Calgary companies that want to be found across the city and southern Alberta.",
    intro:
      "We help Calgary businesses rank for the searches that bring work, whether you are a trade serving the Beltline and Kensington, a clinic in the southwest or a firm with clients across Alberta. We are not based in Calgary; we work remotely, with a written plan, the work done for you and a short monthly report in plain language.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Local SEO for Calgary and nearby towns such as Airdrie, Cochrane and Okotoks.",
      "Service pages for searches like \"[your service] Calgary\".",
      "Google Business Profile and consistent listings.",
      "Technical SEO on WordPress, Shopify and custom sites.",
      "Monthly reports with clicks, enquiries and next steps.",
    ],
    sections: [
      {
        h2: "How do Calgary customers search for services?",
        body: [
          "Calgary is Alberta's largest city, and many searches include a community or a nearby town, such as the Beltline, Kensington, Inglewood, Airdrie or Cochrane. Each one is a chance for a good page or a complete Google Business Profile to beat larger competitors.",
          "We check which searches have real demand for your service, who ranks today and which pages you need.",
        ],
      },
      {
        h2: "Which areas do we cover?",
        body: [
          "We work with businesses across Calgary and the surrounding region, including Airdrie, Cochrane, Okotoks, Chestermere and Strathmore. We only create area pages where you really work.",
        ],
      },
      {
        h2: "What is included?",
        table: {
          head: ["Work", "What you get"],
          rows: [
            ["Keyword research", "A list of Calgary searches worth targeting"],
            ["Page plan and writing", "Service and area pages for those searches"],
            ["Local SEO", "A complete Google Business Profile and consistent listings"],
            ["Technical fixes", "Fast pages Google can crawl and index"],
            ["Reporting", "A short monthly summary in plain language"],
          ],
        },
      },
      {
        h2: "Do you work elsewhere in Canada?",
        body: [
          "Yes. We also help businesses in [Toronto](/en-ca/seo-company-toronto) and across Canada through our [local SEO company](/en-ca/local-seo-company) service.",
        ],
      },
      {"h2": "Which Calgary businesses do we work with?", "body": ["Calgary is home to many energy company head offices, and it also has strong construction, agriculture, logistics and tech sectors, plus a busy tourism season around the Calgary Stampede. Most of our clients are smaller service businesses: trades, clinics, cleaners, real estate teams and professional firms that rely on local searches.", "They usually need a few strong pages and a complete Google Business Profile more than a large monthly retainer."]},
      {"h2": "Which searches do we target for a Calgary business?", "body": ["We focus on searches with buying intent:"], "bullets": ["Service plus city: \"roofer Calgary\" or \"physiotherapy Calgary\".", "Service plus community or nearby town: \"dentist Beltline\" or \"plumber Airdrie\".", "Urgent searches such as \"furnace repair Calgary\", which rise in winter.", "Near me searches, which depend on your Google Business Profile and reviews.", "Questions people ask before they buy."], "after": ["For each search we check who ranks on Google.ca and whether your site can compete."]},
      {"h2": "Do you plan for seasonal demand in Calgary?", "body": ["Yes. Many Calgary services are seasonal: furnace and snow-related work in winter, roofing, landscaping and renovation in the warmer months. We make sure the right pages are published and indexed before demand rises, because a new page needs time before it ranks."]},
      {"h2": "How does a remote SEO partnership work day to day?", "body": ["You get one point of contact, a shared plan and a short call when it helps. We do the research, writing and technical work, send every new page for your approval and publish it once you are happy. Between calls you can email at any time and we reply within one working day.", "Working remotely means there is no office cost in your quote. You pay for research, pages and fixes, priced in CAD before anything starts."]},
      {"h2": "What should you look for when choosing an SEO partner?", "bullets": ["A plan built on keyword research for your own services and areas, not a generic package.", "Clear answers about who does the work and how you will see it.", "No promise of first place on Google, which nobody can honestly make.", "No bulk links or fake reviews, which can harm your site and your Google Business Profile.", "Monthly reporting from Google Search Console and Analytics, not screenshots of rankings alone.", "A notice period you can live with, not a long lock-in."]},
    ],
    faq: [
      { q: "Do you have an office in Calgary?", a: "No. We work remotely with Calgary businesses by email and video call." },
      { q: "Can you help us rank in Edmonton too?", a: "Yes, if you serve customers there, with a page that has real local content." },
      { q: "How soon will we see results?", a: "Technical and profile fixes can help within weeks; new pages usually take three to six months." },
      { q: "How much does SEO cost in Calgary?", a: "You get a written quote in CAD after a free check." },
      {"q": "Do you work with businesses in Airdrie and Cochrane?", "a": "Yes, and across the Calgary region."},
      {"q": "What do you need from us to start?", "a": "Your website, access to Search Console and Google Business Profile if you have them, and your services and areas."},
      {"q": "Will we approve the content?", "a": "Yes. Every page is sent to you before it goes live."},
      {"q": "How do we measure results?", "a": "We track clicks, impressions, enquiries and Google Business Profile calls, and compare them month by month."},
    ],
    ...contactCa(
      "Get a free SEO check for your Calgary business",
      "Email us your website and the areas you cover. We will reply within one business day.",
      "Free SEO check (Calgary)",
    ),
  },
  {
    ...CA,
    path: "/en-ca/web-design-toronto",
    serviceType: "Website design",
    metaTitle: "Web Design for Toronto Businesses",
    metaDescription:
      "Web design for Toronto businesses: fast, mobile-first websites on WordPress, Shopify or custom code, built with SEO for Toronto and GTA searches.",
    h1: "Web Design for Toronto Businesses",
    tagline: "Websites for Toronto and GTA businesses, designed to bring enquiries and built to rank.",
    intro:
      "We design and build websites for businesses across Toronto and the GTA, from a trade in Scarborough to a consultancy downtown. We work remotely, without a local office, and every site is fast, mobile-first and set up for SEO from the first page, with French pages available when you need them.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Ask for a quote",
    bullets: [
      "Custom websites on WordPress with Elementor, Shopify or code.",
      "Service and area pages planned around Toronto and GTA searches.",
      "Mobile-first design that passes Core Web Vitals.",
      "SEO basics, schema and redirects included.",
      "Online stores for businesses that sell products.",
    ],
    sections: [
      {
        h2: "What makes a good website for a Toronto business?",
        body: [
          "Toronto is a crowded market for almost every service, so a website must explain quickly what you do, where you work and how to reach you. The best small business sites have one clear page per service, simple contact options on mobile and answers to the questions customers ask before they call.",
          "We plan those pages around searches in Toronto and the GTA, so the site is ready to rank at launch.",
        ],
      },
      {
        h2: "Which areas do we work with?",
        body: [
          "We build websites for businesses across Toronto, including Scarborough, Etobicoke and North York, and GTA cities such as Mississauga, Brampton, Vaughan and Markham.",
        ],
      },
      {
        h2: "How does a website project work?",
        ordered: true,
        body: ["Every project follows these steps:"],
        bullets: [
          "A call or email about your business and goals.",
          "A page plan and a fixed written quote in CAD.",
          "Homepage and one service page designed for approval.",
          "Build, content and mobile testing.",
          "Launch with redirects, Search Console and a short handover.",
        ],
      },
      {
        h2: "Which platform should you choose?",
        table: {
          head: ["Platform", "Good fit when"],
          rows: [
            ["WordPress with Elementor", "You want to edit pages yourself and grow the site"],
            ["Shopify", "You sell products online"],
            ["Custom code", "Speed, security and full control matter most"],
          ],
        },
        after: ["See our [small business web design](/en-ca/small-business-web-design) page or [SEO for Toronto businesses](/en-ca/seo-company-toronto)."],
      },
      {"h2": "Which Toronto businesses do we build websites for?", "body": ["We build for small and medium businesses across Toronto and the GTA: contractors, clinics, restaurants, studios, real estate teams and professional firms. Most need a clear, fast website that brings calls and form enquiries, and some need English and French versions or pages for customers who speak other languages."]},
      {"h2": "What does every website we build include?", "bullets": ["A page plan based on what customers search for in Toronto and the GTA.", "One page per main service, each with its own title, headings and call to action.", "Fast loading on mobile, tested against Core Web Vitals.", "Contact forms and click-to-call phone numbers.", "Structured data for your business and services.", "A privacy policy that follows Canadian privacy rules.", "Google Search Console and Analytics set up at launch."]},
      {"h2": "Can you redesign our site without losing rankings?", "body": ["Yes. We list every page with traffic or links, keep or improve the content that ranks and set up a 301 redirect for every old URL. After launch we check Search Console every week until the new pages have taken over."]},
      {"h2": "What content do you need from us?", "body": ["Usually only what you already know best: the services you offer, the areas you cover, how customers reach you and a few photos of real work. We turn that into page copy, ask questions where something is missing and send everything for approval before launch. If you already have text, we edit it for clarity and search."]},
      {"h2": "What happens after the website goes live?", "body": ["We connect Google Search Console and Analytics, submit the sitemap and check that every page is indexed. For the first weeks we watch for errors and fix anything that shows up. You can then update the site yourself, order small changes as needed or continue with SEO to grow traffic. The domain, hosting and site are in your name, and the privacy policy follows PIPEDA and, where relevant, Quebec Law 25."]},
    ],
    faq: [
      { q: "Do you have an office in Toronto?", a: "No. We work remotely with Toronto businesses by email and video call." },
      { q: "How long does a website take?", a: "A small service website usually takes a few weeks once content is ready." },
      { q: "Is the website built for SEO?", a: "Yes. Keywords, structure, speed, schema and redirects are part of every build." },
      { q: "How much does a website cost?", a: "You get a fixed written quote in CAD before work starts." },
      {"q": "Do you build bilingual English and French websites?", "a": "Yes, with separate pages for each language and correct hreflang tags."},
      {"q": "Do you write the content?", "a": "We can write or edit it for SEO, or use your own text."},
      {"q": "Can I update the site myself?", "a": "Yes, on WordPress and Shopify. We show you how."},
    ],
    ...contactCa(
      "Ask for a website quote",
      "Email us what your business does and the pages you need. We will reply within one business day.",
      "Website quote (Toronto)",
    ),
  },
];
