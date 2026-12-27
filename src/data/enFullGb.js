// UK pages that match the rest of the Swedish site (27 Dec 2026): SEO for small business, web design,
// pricing, glossary, our work, 2 guides and 3 city pages. UK English, GBP. Keywords and SERP checks:
// seo/portfolio/raw/full-set-serp-2026-12-27.md. No prices, reviews or results we cannot show.
import { PROJECTS } from "@/data/projects";

const GB = { hreflang: "en-GB", ogLocale: "en_GB", country: "United Kingdom" };

const contactGb = (title, lead, subject) => ({ contactTitle: title, contactLead: lead, mailSubject: subject });

const workBullets = (projects) =>
  projects.filter((p) => p.show).map((p) => `${p.name} (${p.typeEn || p.type.replace("Sverige", "Sweden")}): ${p.textEn || p.text}`);

export const EN_FULL_GB = [
  {
    ...GB,
    path: "/en-gb/seo-services-for-small-business",
    serviceType: "Search engine optimisation",
    metaTitle: "SEO Services for Small Business in the UK",
    metaDescription:
      "SEO services for UK small businesses: keyword research, service pages, local SEO, technical fixes and monthly reporting, with a written quote in GBP.",
    h1: "SEO Services for Small Businesses in the UK",
    tagline: "Practical SEO for small firms that need more enquiries from Google, not more jargon.",
    intro:
      "Our SEO services for small businesses cover everything a smaller firm needs to be found on Google: research into what your customers search for, pages written for those searches, local SEO, technical fixes and a short monthly report. We work with sole traders, trades, clinics, consultants and local service firms across the UK, and we explain every step in plain English.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Keyword research based on what your customers actually type into Google.",
      "Service and location pages written to rank and to turn visits into enquiries.",
      "Google Business Profile and local SEO for firms that serve a town or region.",
      "Technical fixes on WordPress, Shopify and custom sites, done by us.",
      "A monthly report with clicks, enquiries and what we did, without vanity metrics.",
    ],
    sections: [
      {
        h2: "What do SEO services for small businesses include?",
        body: [
          "SEO for a small business is about a handful of pages doing the hard work: the homepage, one page for each service and, where it makes sense, pages for the towns you cover. We find the searches with real buying intent, make sure each one has the right page, and fix anything that stops Google from showing those pages.",
          "Unlike large agencies, we do not sell bundles of hours or hundreds of low-quality links. Every task in your plan is tied to a keyword, a page or a technical problem we can show you.",
        ],
      },
      {
        h2: "Why is SEO worth it for a small business?",
        body: [
          "People who search for a service on Google are already looking for someone to hire. Ranking for those searches brings enquiries every month without paying for each click, as you do with Google Ads. A small business with good service pages can often outrank larger competitors whose pages are generic.",
          "SEO takes time, usually several months before the effect is clear, so it works best alongside other marketing rather than instead of it.",
        ],
      },
      {
        h2: "What does our SEO work look like month by month?",
        table: {
          head: ["Stage", "What we do", "What you get"],
          rows: [
            ["Month 1", "Audit, keyword research, page plan", "A clear list of pages and fixes, in priority order"],
            ["Months 2 to 3", "Rewrite or create service pages, technical fixes, local SEO", "Pages that match real searches and load fast"],
            ["Month 4 onwards", "New pages, internal links, content updates, reporting", "Steady growth in clicks and enquiries"],
          ],
        },
      },
      {
        h2: "Do you offer local SEO for small businesses?",
        body: [
          "Yes. If you serve customers in a town, city or region, local SEO is usually the fastest win: a complete Google Business Profile, consistent business details across directories and a page for each area you really cover. See our [local SEO services](/en-gb/local-seo-services) for the details.",
        ],
      },
      {
        h2: "Can you also build or fix our website?",
        body: [
          "Yes. We build websites as well, so we make the technical changes ourselves instead of passing a list to another developer. If your current site is slow or hard to update, our [small business website design](/en-gb/small-business-website-design) service may be the better starting point.",
        ],
      },
      {
        h2: "How do we start?",
        ordered: true,
        body: ["Getting started is simple:"],
        bullets: [
          "Email us your website and the services you want more enquiries for.",
          "We run a free check and reply within one working day.",
          "You get a written plan and a quote in GBP before any work starts.",
        ],
      },
      {"h2": "What mistakes do small business websites make with SEO?", "bullets": ["One page listing every service, so no service can rank on its own.", "Pages written about the business instead of answering what customers search for.", "No Google Business Profile, or one with the wrong category and missing services.", "Slow themes and plugins that fail Core Web Vitals on mobile.", "New websites launched without redirects, losing rankings the old site had."]},
      {"h2": "How do you report on SEO results?", "body": ["Every month you get a short report: clicks and impressions from Google Search Console, the pages and searches that grew, enquiries from organic search in Google Analytics, what we did and what comes next. We do not fill reports with numbers that do not matter to your business."]},
      {"h2": "Which types of business do we help most?", "body": ["Most clients in the UK are service businesses where one new customer is worth a lot: trades and home services, clinics and therapists, accountants, solicitors and other advisers, cleaning companies, consultants and local studios. We also work with small B2B and software companies. What they share is a website that should bring enquiries but does not yet show up for the searches that matter."]},
      {"h2": "How do you choose which pages to build first?", "body": ["We sort every keyword by three things: how many people search for it, how strong the pages ranking today are, and how likely a searcher is to become a customer. Searches with buying intent and weak competition go first, because they can bring enquiries soonest. Bigger, harder keywords come later, once the site has earned more trust from Google."], "table": {"head": ["Priority", "Typical searches", "Why"], "rows": [["First", "Service plus city, urgent searches", "High intent, often weaker competition"], ["Second", "Service pages without a city", "More volume, more competition"], ["Third", "Guides and questions", "Builds trust and links to service pages"]]}},
    ],
    faq: [
      { q: "How much do SEO services for small businesses cost?", a: "It depends on how many pages and fixes are needed. You get a written quote in GBP after a free check. Our pricing page explains what affects the price." },
      { q: "How long does SEO take for a small business?", a: "Technical fixes can help within weeks. New pages usually take three to six months to reach their full position." },
      { q: "Do you work with sole traders?", a: "Yes. Many of our clients are one-person businesses and small teams." },
      { q: "Do I have to sign a long contract?", a: "No. We agree a plan and you can stop at the end of any month." },
      { q: "Can you guarantee first place on Google?", a: "No one can honestly guarantee rankings. We focus on the work that moves rankings and enquiries." },
      { q: "Do you work across the UK?", a: "Yes. We work remotely with businesses in England, Scotland, Wales and Northern Ireland." },
    ],
    ...contactGb(
      "Get a free SEO check for your business",
      "Email us your website address and the services you want to be found for. We will reply within one working day with what we would fix first. It is free and there is no commitment.",
      "Free SEO check (UK small business)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/small-business-website-design",
    serviceType: "Website design",
    metaTitle: "Small Business Website Design in the UK",
    metaDescription:
      "Small business website design for UK firms: fast, mobile-friendly websites in WordPress, Shopify or custom code, built with SEO from the first page.",
    h1: "Small Business Website Design for UK Firms",
    tagline: "Websites that load fast, look professional and are built to be found on Google.",
    intro:
      "We design and build websites for small businesses across the UK: service firms, trades, consultants, clinics and online shops. Every site is mobile-friendly, fast and set up for SEO from the start, so you do not need to rebuild it a year later to rank. You get a site you can update yourself and a team that explains each choice in plain English.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Ask for a quote",
    bullets: [
      "Custom design in WordPress with Elementor, Shopify or hand-coded sites.",
      "Mobile-first layouts that pass Core Web Vitals.",
      "Service pages, contact forms and clear calls to action on every page.",
      "SEO basics included: titles, headings, schema, sitemap and redirects.",
      "Online shops for businesses that sell products, built as part of web development.",
    ],
    sections: [
      {
        h2: "What does a small business website need?",
        body: [
          "Most small business websites need fewer pages than people think, but each page must do a clear job. A typical site has a homepage, one page for each main service, an about page, a contact page with a form, and a privacy policy that meets UK GDPR.",
          "The service pages matter most for Google and for enquiries. We write or edit them around the searches your customers make, so the new site starts ranking instead of waiting for a separate SEO project.",
        ],
      },
      {
        h2: "Which platform is right for my business?",
        table: {
          head: ["Platform", "Best for", "Things to know"],
          rows: [
            ["WordPress with Elementor", "Service businesses that want to edit pages themselves", "Flexible and widely supported; needs updates and good hosting"],
            ["Shopify", "Shops that sell products online", "Hosting and payments included; monthly fees and app costs"],
            ["Custom code (for example Next.js)", "Sites where speed and control matter most", "Very fast and secure; changes usually need a developer"],
          ],
        },
        after: ["We recommend a platform after we understand how you work, not before."],
      },
      {
        h2: "How do you make a new website good for SEO?",
        body: [
          "We plan the page structure around keywords, give every page one clear topic, write unique titles and meta descriptions, add structured data and make sure the site loads fast on a phone. When we replace an old site, we redirect every old URL with a 301 so you keep the rankings you already have.",
          "After launch we submit the sitemap to Google Search Console and check that the pages are indexed.",
        ],
      },
      {
        h2: "How does a website project work?",
        ordered: true,
        body: ["A typical project follows these steps:"],
        bullets: [
          "A call or email to understand your business, customers and goals.",
          "A page plan and a written quote in GBP.",
          "Design of the homepage and one service page for your approval.",
          "Build of the full site, content in place and testing on mobile.",
          "Launch, redirects, Search Console setup and a short training session.",
        ],
      },
      {
        h2: "What happens after the website is live?",
        body: [
          "You can update the site yourself, or ask us for changes when you need them. Many clients continue with [SEO services](/en-gb/seo-services-for-small-business) once the site is live, so new pages and improvements keep bringing in visitors.",
        ],
      },
      {"h2": "What does every website we build include?", "bullets": ["A page plan based on keyword research.", "Mobile-first design tested on real phones.", "Contact forms, click-to-call numbers and clear calls to action.", "Structured data for your business and services.", "A privacy policy and cookie consent that follow UK rules.", "Google Search Console and Analytics set up at launch.", "A short training session so you can edit the site yourself."]},
      {"h2": "How do you make a small business website fast?", "bullets": ["A light theme or custom code instead of a heavy page builder template.", "Images compressed and served in modern formats at the right size.", "Only the plugins or apps the site really needs.", "Good hosting close to your customers, with caching.", "Fonts and scripts loaded only where they are used."], "after": ["Speed matters for customers on phones and for Google's Core Web Vitals, so we test every page before launch."]},
      {"h2": "Should you redesign or rebuild your current site?", "body": ["If your current site loads reasonably, ranks for some searches and you can edit it, a redesign of key pages is often enough. If it is slow, hard to update, built on an old theme or missing pages for your main services, a rebuild is usually cheaper over time. We look at your site and Search Console data first and tell you honestly which one we would choose."]},
    ],
    faq: [
      { q: "How much does a small business website cost in the UK?", a: "It depends on the number of pages, the platform and whether you need a shop. You get a fixed written quote in GBP before work starts. See our pricing page for what affects the price." },
      { q: "How long does it take to build a website?", a: "A small service website usually takes a few weeks from approved design to launch, depending on how quickly content is ready." },
      { q: "Will I be able to edit the website myself?", a: "Yes, on WordPress and Shopify. We show you how to update text, images and pages." },
      { q: "Do you write the content?", a: "We can write or edit the content for SEO, or work with text you already have." },
      { q: "Can you redesign my existing website without losing rankings?", a: "Yes. We map every old URL to the new site and set up 301 redirects before launch." },
      { q: "Do you build online shops?", a: "Yes. Online shops on Shopify or WooCommerce are part of our web development work." },
    ],
    ...contactGb(
      "Ask for a website quote",
      "Email us what your business does, the pages you think you need and any websites you like. We will reply within one working day with questions or a first estimate.",
      "Website design quote (UK)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/pricing",
    schemaType: "WebPage",
    metaTitle: "SEO and Website Pricing in the UK: What Affects Cost",
    metaDescription:
      "How much SEO and a small business website cost in the UK: the pricing models we use, what changes the price and how our written quotes in GBP work.",
    h1: "SEO and Website Pricing for UK Businesses",
    tagline: "How we price SEO and websites, and what makes a project cost more or less.",
    intro:
      "The cost of SEO and of a new website depends on how much work your business really needs. We do not publish a fixed price list, because a five-page site for a plumber and a fifty-page site for a clinic group are very different jobs. Instead, every client gets a free check and a written quote in GBP before any work starts. This page explains how we price and what changes the cost.",
    heroImage: "/img/services-hero.webp",
    ctaLabel: "Get a free quote",
    sections: [
      {
        h2: "How is SEO usually priced in the UK?",
        table: {
          head: ["Pricing model", "How it works", "Best for"],
          rows: [
            ["Monthly retainer", "A fixed monthly fee for an agreed list of tasks", "Ongoing SEO where results build over months"],
            ["One-off project", "A fixed price for a defined job", "An SEO audit, a migration or a page rewrite"],
            ["Hourly", "Billed by the hour for advice or small fixes", "Short consultations and occasional help"],
          ],
        },
        after: ["Most small businesses start with a one-off audit and move to a monthly plan once the priorities are clear."],
      },
      {
        h2: "What affects the cost of SEO?",
        bullets: [
          "How competitive your keywords are and how strong the sites ranking for them are.",
          "How many pages need to be written or rewritten.",
          "The technical state of your website and the platform it runs on.",
          "Whether you need local SEO for one town or several regions.",
          "How much reporting and contact you want each month.",
        ],
      },
      {
        h2: "How much does a website cost?",
        body: [
          "The price of a small business website depends mainly on the number of pages, the platform and how much content we write. A simple service website with a handful of pages is a smaller job than an online shop with products, payments and delivery options.",
          "Our website quotes are fixed: we agree the pages and features in writing, and the price does not change unless you ask for something extra.",
        ],
      },
      {
        h2: "What costs come on top of the build?",
        table: {
          head: ["Cost", "Who pays it", "Notes"],
          rows: [
            ["Domain name", "You, once a year", "Registered in your name so you always own it"],
            ["Hosting", "You, monthly or yearly", "Included in Shopify; chosen with you for WordPress"],
            ["Premium plugins or apps", "You, if needed", "We only suggest paid add-ons when they are worth it"],
            ["Ongoing changes", "Optional", "Ask us when you need them, or edit the site yourself"],
          ],
        },
      },
      {
        h2: "How do our quotes work?",
        ordered: true,
        body: ["Every project starts the same way:"],
        bullets: [
          "You email us your website, or what you want built.",
          "We check it for free and reply within one working day.",
          "You get a written quote in GBP with the tasks, the timeline and the price.",
          "Work starts only after you approve it.",
        ],
      },
    ],
    faq: [
      { q: "Why do you not publish fixed prices?", a: "Because the right amount of work differs a lot between businesses. A written quote after a free check is fairer than a package that does not fit." },
      { q: "Is VAT included in your quotes?", a: "Each quote states clearly how VAT applies to your project." },
      { q: "Do you require a long contract for SEO?", a: "No. Monthly plans can be stopped at the end of any month." },
      { q: "Do I own my website and domain?", a: "Yes. The domain is registered in your name and you own the website once it is paid for." },
      { q: "Can I start with a small budget?", a: "Yes. A one-off audit or a single service page is a good first step." },
    ],
    ...contactGb(
      "Get a free quote",
      "Email us your website or describe the site you need. We will reply within one working day with questions or a first estimate in GBP.",
      "Quote request (UK)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/seo-glossary",
    schemaType: "DefinedTermSet",
    metaTitle: "SEO Glossary: SEO Terms Explained in Plain English",
    metaDescription:
      "SEO glossary with the most common SEO terms explained simply: keyword, SERP, backlink, CTR, canonical, alt text, nofollow, indexing, Core Web Vitals and more.",
    h1: "SEO Glossary: Common SEO Terms Explained",
    tagline: "The words you will hear from any SEO agency, explained in one or two sentences each.",
    intro:
      "SEO comes with a lot of jargon. This glossary explains the terms you are most likely to see in an SEO report, an audit or a conversation with an agency, in plain English and with a short example where it helps.",
    heroImage: "/img/content-writing-workspace.webp",
    ctaLabel: "Ask us a question",
    sections: [
      { h2: "What is a keyword?", body: ["A keyword is the word or phrase people type into Google, such as \"plumber in Leeds\". Each important page on your site should target one main keyword and its close variations."] },
      { h2: "What is a SERP?", body: ["SERP stands for search engine results page: the page Google shows after a search, with ads, the map, organic results and other features."] },
      { h2: "What is organic traffic?", body: ["Visitors who reach your site from unpaid Google results, as opposed to paid ads."] },
      { h2: "What is a backlink?", body: ["A link from another website to yours. Relevant links from trusted sites help Google see your pages as more important."] },
      { h2: "What is CTR?", body: ["Click-through rate: the share of people who click your result after seeing it. If 100 people see your page in Google and 5 click, the CTR is 5%. Google Search Console shows it for every page."] },
      { h2: "What is indexing?", body: ["Google adding a page to its index, the database it uses to show results. A page that is not indexed cannot rank."] },
      { h2: "What is a canonical tag?", body: ["A line of code that tells Google which version of a page is the main one when several URLs show the same content."] },
      { h2: "What is alt text?", body: ["A short description of an image in the code. It helps people using screen readers and helps Google understand the image."] },
      { h2: "What is a nofollow link?", body: ["A link marked so that it does not pass ranking value. Paid links should be marked as sponsored, a similar attribute."] },
      { h2: "What are Core Web Vitals?", body: ["Google's measurements of loading speed, responsiveness and visual stability on real devices. Good scores support rankings and keep visitors on the page."] },
      { h2: "What is local SEO?", body: ["SEO for businesses that serve a specific area, including the Google Business Profile and the map results. See our [local SEO services](/en-gb/local-seo-services)."] },
      { h2: "What is an SEO audit?", body: ["A review of a website's technical health, content and links, ending with a list of fixes in priority order. See our [SEO audit services](/en-gb/seo-audit-services)."] },
      { h2: "What is search intent?", body: ["The reason behind a search: to learn something, to compare options or to buy. A page ranks best when it matches the intent of its keyword."] },
      { h2: "What is a 301 redirect?", body: ["A permanent redirect from an old URL to a new one. It keeps most of the old page's ranking value when a site is redesigned or moved."] },
      { h2: "What is AEO?", body: ["Answer engine optimisation: making your pages easy for answer engines such as Google AI Overviews, ChatGPT and Perplexity to read and quote. It relies on clear answers, FAQs and structured data."] },
      { h2: "What is GEO?", body: ["Generative engine optimisation: helping AI tools that write their own answers mention, describe and link to your business correctly. It builds on SEO with clear facts, consistent business details and content worth citing."] },
      { h2: "What are Google AI Overviews?", body: ["The AI-written summaries Google shows above some search results, with links to the pages it used. Pages that rank well and answer the question clearly are more likely to be linked."] },
    ],
    faq: [
      { q: "What does SEO stand for?", a: "Search engine optimisation: improving a website so it appears higher in unpaid search results." },
      { q: "What is the difference between SEO and PPC?", a: "SEO brings unpaid traffic from organic results; PPC (pay per click) means paying for ads each time someone clicks." },
      { q: "Where can I see my CTR and positions?", a: "In Google Search Console, under Performance." },
    ],
    ...contactGb(
      "Have a question about a term in your SEO report?",
      "Email us the report or the term. We will explain it in plain English, free of charge.",
      "SEO question (UK)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/our-work",
    schemaType: "CollectionPage",
    metaTitle: "Our Work: Websites, Online Shops and SEO Projects",
    metaDescription:
      "Websites, online shops and SEO projects we have worked on, from Shopify stores and WordPress sites to ongoing SEO for service businesses.",
    h1: "Our Work: Websites and SEO Projects",
    tagline: "Real projects we have built or worked on. Click through to see the live sites.",
    intro:
      "Here are websites, online shops and SEO projects we have worked on for clients in different countries. We only list real projects, and we do not publish figures that we cannot back up. If you would like to know more about a project similar to yours, ask us.",
    heroImage: "/img/portfolio-hero.webp",
    ctaLabel: "Talk about your project",
    sections: [
      {
        h2: "Which projects have we worked on?",
        bullets: workBullets(PROJECTS),
      },
      {
        h2: "What kind of work do we do for UK businesses?",
        body: [
          "For UK clients we offer the same services: [SEO for small businesses](/en-gb/seo-services-for-small-business), [local SEO](/en-gb/local-seo-services), [technical SEO](/en-gb/technical-seo-services), [content writing](/en-gb/seo-content-writing-services) and [website design](/en-gb/small-business-website-design). We work remotely and report in plain English.",
        ],
      },
    ],
    faq: [
      { q: "Can I speak to a past client?", a: "Ask us and we will check whether a client in a similar line of work is happy to talk." },
      { q: "Why are some projects in Sweden?", a: "We started with Swedish clients and now work with businesses in the UK, the US and Canada too." },
    ],
    ...contactGb(
      "Talk about your project",
      "Email us what you need and a link to your current site, if you have one. We will reply within one working day.",
      "Project enquiry (UK)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/guides/seo-checklist",
    schemaType: "Article",
    metaTitle: "SEO Checklist for Small Business Websites (UK Guide)",
    metaDescription:
      "A practical SEO checklist for UK small business websites: setup, keywords, on-page SEO, local SEO, technical checks and what to review every month.",
    h1: "SEO Checklist for Small Business Websites",
    tagline: "Go through these checks in order and you will have covered the basics most sites miss.",
    intro:
      "This SEO checklist covers the steps that matter most for a small business website, in the order we work through them for clients. Tick off each section and you will have a site that Google can crawl, understand and show for the searches that bring customers.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    sections: [
      {
        h2: "What should you set up first?",
        bullets: [
          "Verify your site in Google Search Console and submit the XML sitemap.",
          "Set up Google Analytics 4 and track enquiries as key events.",
          "Check that the site uses HTTPS and that only one version (with or without www) loads.",
          "Create or claim your Google Business Profile if you serve customers locally.",
        ],
      },
      {
        h2: "How do you choose keywords for each page?",
        bullets: [
          "List every service you offer and the towns you cover.",
          "Look up search volume and difficulty in a keyword tool for the UK.",
          "Search each keyword on Google and see what kind of pages rank.",
          "Give every important page one main keyword; never target the same keyword with two pages.",
        ],
      },
      {
        h2: "What should every page have on it?",
        table: {
          head: ["Element", "Check"],
          rows: [
            ["Title tag", "Main keyword near the start, under about 60 characters"],
            ["Meta description", "A clear reason to click, under about 155 characters"],
            ["H1", "One per page, describing the page's topic"],
            ["Headings", "Questions your customers ask, answered right below"],
            ["Images", "Compressed files with descriptive alt text"],
            ["Internal links", "Links to related services and from the homepage"],
            ["Call to action", "Phone, form or email visible on every page"],
          ],
        },
      },
      {
        h2: "Which technical checks matter most?",
        bullets: [
          "Pages load quickly on a phone and pass Core Web Vitals.",
          "No important page is blocked by robots.txt or a noindex tag.",
          "Old URLs redirect with a 301 to the right new page.",
          "No broken internal links or redirect chains.",
          "Structured data for your business, services and FAQs.",
        ],
        after: ["If you are unsure about any of these, an [SEO audit](/en-gb/seo-audit-services) will find and rank the problems for you."],
      },
      {
        h2: "What should you check for local SEO?",
        bullets: [
          "Business name, address and phone number are the same everywhere online.",
          "Google Business Profile has the right categories, services, hours and photos.",
          "You ask happy customers for reviews and reply to them.",
          "Each area you really serve has useful local information, not just a swapped town name.",
        ],
      },
      {
        h2: "What should you review every month?",
        bullets: [
          "Clicks, impressions and positions in Search Console.",
          "New pages that are not indexed yet.",
          "Pages with many impressions but a low click-through rate, to improve their titles.",
          "Enquiries from organic search in Google Analytics.",
        ],
      },
      {"h2": "How do you check your Google Business Profile?", "bullets": ["The primary category matches your main service.", "All services and service areas are listed.", "Opening hours, phone number and website link are correct.", "Real photos of your work, team and premises are uploaded.", "You ask happy customers for reviews and reply to every review.", "Name, address and phone match your website and main directories."]},
      {"h2": "How do you plan content after the basics?", "body": ["Once each service has its own page, list the questions customers ask before they buy: price, time, process, comparisons and problems. Answer each one either on the right service page or in a short guide that links back to it. Write the answer first, then the detail, so readers and AI search tools can use it."]},
      {"h2": "Which tools help with this checklist?", "table": {"head": ["Tool", "Use"], "rows": [["Google Search Console", "Indexing, clicks, impressions and errors"], ["Google Analytics 4", "Visitors and enquiries"], ["PageSpeed Insights", "Speed and Core Web Vitals"], ["Google Business Profile", "Local search and reviews"], ["Semrush or Ahrefs", "Keyword volumes and competitors"]]}},
    ],
    faq: [
      { q: "How long does it take to go through this checklist?", a: "A small site can cover the setup and on-page checks in a few days. Content and local SEO are ongoing." },
      { q: "Do I need paid tools?", a: "No. Google Search Console, Google Analytics and Google Business Profile are free. Paid tools help with keyword research." },
      { q: "What if I do not have time?", a: "We can go through the checklist for you and fix what is missing. See our SEO services for small business." },
    ],
    ...contactGb(
      "Want us to check your site against this list?",
      "Email us your website address. We will reply within one working day with the three most important items to fix.",
      "SEO checklist review (UK)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/guides/how-to-create-a-business-website",
    schemaType: "Article",
    metaTitle: "How to Create a Business Website: Step-by-Step UK Guide",
    metaDescription:
      "How to create a business website in the UK step by step: domain, platform, pages, content, UK GDPR and cookies, SEO basics and launch checks.",
    h1: "How to Create a Business Website, Step by Step",
    tagline: "From domain name to launch, the decisions that matter for a small business website in the UK.",
    intro:
      "Creating a business website is easier than ever, but a few early decisions decide whether the site brings enquiries or just sits there. This guide walks through each step in order, with the UK rules you need to follow and the SEO basics to build in from the start.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Ask for a quote",
    sections: [
      {
        h2: "What are the steps to create a business website?",
        ordered: true,
        body: ["These are the eight steps we follow:"],
        bullets: [
          "Decide what the website must achieve: calls, form enquiries, bookings or sales.",
          "Register a domain name in your own name, ideally .co.uk or .com.",
          "Choose a platform: WordPress, Shopify, a website builder or custom code.",
          "Plan the pages: home, one page per service, about, contact and privacy policy.",
          "Write the content around the searches your customers make.",
          "Design for mobile first and keep the site fast.",
          "Add the legal pages and cookie consent required in the UK.",
          "Launch, connect Google Search Console and check that pages are indexed.",
        ],
      },
      {
        h2: "Which pages does a small business website need?",
        table: {
          head: ["Page", "Purpose"],
          rows: [
            ["Homepage", "Explains what you do, where and for whom, with a clear call to action"],
            ["Service pages", "One page per main service, each targeting its own keyword"],
            ["About", "Who is behind the business and why customers can trust you"],
            ["Contact", "Phone, email, form and, if relevant, address and opening hours"],
            ["Privacy policy", "How you handle personal data under UK GDPR"],
          ],
        },
      },
      {
        h2: "What UK rules apply to a business website?",
        bullets: [
          "UK GDPR and the Data Protection Act 2018: say what personal data you collect and why, in a privacy policy.",
          "PECR: ask for consent before setting non-essential cookies, such as analytics or advertising cookies.",
          "Companies Act requirements: limited companies show their registered name, number and office address.",
          "Consumer rules for online shops, such as clear prices and cancellation rights.",
        ],
        after: ["This is general information, not legal advice. For a specific case, check the ICO's guidance or ask a solicitor."],
      },
      {
        h2: "How do you make the website easy to find on Google?",
        body: [
          "Plan one main keyword for each page before you write it, use it in the title and H1, answer the questions customers ask, and link your service pages from the homepage. Our [SEO checklist](/en-gb/guides/seo-checklist) lists every check in order.",
        ],
      },
      {
        h2: "What are the most common mistakes?",
        bullets: [
          "One page listing every service, instead of a page for each.",
          "Text copied from competitors or written for search engines rather than people.",
          "No clear phone number or form on mobile.",
          "Slow themes and too many plugins.",
          "Launching a new site without redirects from the old URLs.",
        ],
      },
      {"h2": "How much time does it take to build a small business website?", "body": ["Planning and content usually take longer than the build itself. A small service website with five to ten pages often takes a few weeks from first plan to launch when content is ready, and longer if text and photos still need to be written or taken. Online stores and sites with bookings or integrations take more time."]},
      {"h2": "What should you prepare before you start?", "bullets": ["A list of every service you want customers to find.", "The towns, cities or regions you serve.", "Real photos of your work, team or premises.", "Proof you can show: years in business, certifications, real reviews you have permission to use.", "A budget in GBP for the build and for yearly costs such as domain and hosting.", "Your company details for the website footer, as required for UK companies."]},
      {"h2": "How do you keep the website working after launch?", "bullets": ["Update the platform, theme and plugins regularly, with backups.", "Check Search Console monthly for errors and pages that drop out of the index.", "Add new pages when you add services or areas.", "Refresh old pages with new photos, prices and answers.", "Test the contact form every month so no enquiry is lost."]},
    ],
    faq: [
      { q: "Should I build my business website myself?", a: "A website builder works for a very simple site. If the site must bring enquiries from Google, it is worth having it planned and built with SEO in mind." },
      { q: "How long does it take to create a business website?", a: "A small service website usually takes a few weeks, most of it spent on content." },
      { q: "Can you build it for me?", a: "Yes. See our small business website design service." },
    ],
    ...contactGb(
      "Want us to build it for you?",
      "Email us what your business does and the pages you need. We will reply within one working day.",
      "Business website (UK)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/seo-agency-leeds",
    serviceType: "Search engine optimisation",
    metaTitle: "SEO Agency for Leeds Businesses",
    metaDescription:
      "SEO for Leeds businesses: keyword research, service and location pages, local SEO across Leeds and West Yorkshire, technical fixes and plain English reports.",
    h1: "SEO Agency for Leeds Businesses",
    tagline: "Remote SEO for Leeds firms that want more enquiries from local searches.",
    intro:
      "We help Leeds businesses rank for the searches their customers make, from a trade covering Headingley and Roundhay to a consultancy serving clients across West Yorkshire. We do not have an office in Leeds: we work remotely, which keeps our costs down and lets us focus on the work that moves rankings. You get a clear plan, the work done and a short monthly report.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Local SEO for Leeds and nearby towns such as Bradford, Wakefield and Harrogate.",
      "Service pages written for searches like \"[your service] Leeds\".",
      "Google Business Profile setup and improvement.",
      "Technical fixes so Google can crawl and index every important page.",
      "Monthly reporting with clicks and enquiries, not vanity numbers.",
    ],
    sections: [
      {
        h2: "Why does local SEO matter in Leeds?",
        body: [
          "Leeds is one of the largest cities in England and the main business centre of West Yorkshire, so most service searches are crowded. Customers often add a district or a nearby town to their search, which gives smaller firms a chance to rank with well-built local pages.",
          "We look at the searches for your service in Leeds and the surrounding area, see which pages rank today, and build or improve the pages that can realistically compete.",
        ],
      },
      {
        h2: "Which areas around Leeds do we cover?",
        body: [
          "We work with businesses across the city and the wider region, including the city centre, Headingley, Chapel Allerton, Roundhay, Horsforth and Morley, and towns such as Bradford, Wakefield, Harrogate and Huddersfield. We only create area pages for places you really serve, each with information that is useful to customers there.",
        ],
      },
      {
        h2: "What does SEO for a Leeds business include?",
        table: {
          head: ["Work", "Why"],
          rows: [
            ["Keyword research for Leeds searches", "Find the searches with buying intent and realistic competition"],
            ["Service and area pages", "Give each search a page that answers it"],
            ["Google Business Profile", "Appear in the map results for local searches"],
            ["Technical SEO", "Fast, indexable pages on mobile"],
            ["Reporting", "See what changed and what it brought"],
          ],
        },
      },
      {
        h2: "Do we work in other UK cities?",
        body: [
          "Yes. We also work with businesses in [Glasgow](/en-gb/seo-agency-glasgow) and [Manchester](/en-gb/web-design-manchester), and anywhere else in the UK through our [SEO services for small business](/en-gb/seo-services-for-small-business).",
        ],
      },
      {"h2": "Which Leeds businesses do we work with?", "body": ["Leeds has a broad economy: legal and financial firms in the city centre, a growing digital and tech sector, two large universities, the hospitals of the Leeds Teaching Hospitals trust and a busy retail core around Trinity Leeds and Briggate. Around them sit thousands of smaller firms that live on local searches: trades, clinics, cleaners, letting agents, accountants and consultants.", "We mostly help that second group: owner-run businesses and small teams that need steady enquiries from customers in Leeds and West Yorkshire, and do not have a marketing department."]},
      {"h2": "Which searches do we target for a Leeds business?", "body": ["We start with the searches that show someone is ready to hire, then add the ones that bring them in earlier:"], "bullets": ["Service plus city: for example \"accountant Leeds\" or \"boiler repair Leeds\".", "Service plus district: \"dentist Headingley\" or \"electrician Horsforth\".", "Urgent searches: \"emergency locksmith Leeds\" or \"same day plumber\".", "Near me searches, which depend mostly on your Google Business Profile and reviews.", "Questions people ask before they buy, answered on your service pages and in FAQs."], "after": ["For each search we check the live results on Google: who ranks, how strong their sites are and whether a page like yours can realistically compete."]},
      {"h2": "What makes a Leeds location page useful instead of thin?", "body": ["A good location page is written for people in that place, not for search engines. It says which parts of Leeds you cover, how quickly you can be there, which jobs you do most there and how customers can reach you. It can show photos of real work in the area and answer local questions, such as parking or access rules for a property in the city centre.", "Pages that only swap the name of a town are treated by Google as doorway pages and rarely rank. We only create location pages where you genuinely work and have something useful to say."]},
      {"h2": "How does a remote SEO partnership work day to day?", "body": ["You get one point of contact, a shared plan and a short call when it helps. We do the research, writing and technical work, send every new page for your approval and publish it once you are happy. Between calls you can email at any time and we reply within one working day.", "Working remotely means there is no office cost in your quote. You pay for research, pages and fixes, priced in GBP before anything starts."]},
      {"h2": "What should you look for when choosing an SEO partner?", "bullets": ["A plan built on keyword research for your own services and areas, not a generic package.", "Clear answers about who does the work and how you will see it.", "No promise of first place on Google, which nobody can honestly make.", "No bulk links or fake reviews, which can harm your site and your Google Business Profile.", "Monthly reporting from Google Search Console and Analytics, not screenshots of rankings alone.", "A notice period you can live with, not a long lock-in."]},
    ],
    faq: [
      { q: "Do you have an office in Leeds?", a: "No. We work remotely with Leeds businesses by email and video call." },
      { q: "How long does local SEO take in Leeds?", a: "Profile and technical fixes can help within weeks. New pages usually need three to six months." },
      { q: "Can you help my business appear in the Google map?", a: "Yes. We improve your Google Business Profile, your business details across directories and your reviews process." },
      { q: "How much does SEO cost for a Leeds business?", a: "You get a written quote in GBP after a free check. See our pricing page." },
      {"q": "Do you work with Bradford and Wakefield businesses too?", "a": "Yes. We work with businesses across West Yorkshire, and we add area pages only where a business really serves customers."},
      {"q": "What do you need from us to start?", "a": "Access to Google Search Console and Google Analytics if you have them, your Google Business Profile, and a short list of the services and areas you want more work from."},
      {"q": "Will you write the pages or do we?", "a": "We write them, in UK English, and send them to you for approval before anything goes live."},
      {"q": "How do we measure whether SEO is working?", "a": "We track clicks and impressions in Search Console, enquiries in Analytics and calls from your Google Business Profile, and compare them month by month."},
    ],
    ...contactGb(
      "Get a free SEO check for your Leeds business",
      "Email us your website and the areas you serve. We will reply within one working day with the first things we would fix.",
      "Free SEO check (Leeds)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/seo-agency-glasgow",
    serviceType: "Search engine optimisation",
    metaTitle: "SEO Agency for Glasgow Businesses",
    metaDescription:
      "SEO for Glasgow businesses: local SEO across Glasgow and the west of Scotland, service pages, Google Business Profile, technical SEO and clear monthly reports.",
    h1: "SEO Agency for Glasgow Businesses",
    tagline: "SEO for Glasgow firms that want to be found by customers across the city and the west of Scotland.",
    intro:
      "We help Glasgow businesses rank for the searches that bring work: a trade serving the Southside, a clinic in the West End or a consultancy with clients across Scotland. We are not based in Glasgow and work remotely, with a written plan, the work done for you and a short monthly report in plain English.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Local SEO for Glasgow and towns such as Paisley, East Kilbride and Hamilton.",
      "Service pages for searches like \"[your service] Glasgow\".",
      "Google Business Profile and consistent business listings.",
      "Technical SEO on WordPress, Shopify and custom sites.",
      "Monthly reports with clicks, enquiries and next steps.",
    ],
    sections: [
      {
        h2: "How do Glasgow customers search for services?",
        body: [
          "Glasgow is Scotland's largest city, and many searches include a district or a nearby town, such as the West End, Merchant City, Finnieston, the Southside or Paisley. Each of these is a chance for a well-built page or a strong Google Business Profile to appear above larger competitors with generic pages.",
          "We check which searches have real demand for your service, who ranks for them today, and which pages you need to compete.",
        ],
      },
      {
        h2: "Which areas around Glasgow do we cover?",
        body: [
          "We work with businesses across Glasgow and the surrounding area, including Paisley, East Kilbride, Hamilton, Motherwell, Clydebank and Bearsden. We create area pages only where you really work and have something useful to say about that area.",
        ],
      },
      {
        h2: "What is included in our SEO for Glasgow businesses?",
        table: {
          head: ["Work", "What you get"],
          rows: [
            ["Keyword research", "A list of Glasgow searches worth targeting"],
            ["Page plan and writing", "Service and area pages that match those searches"],
            ["Local SEO", "A complete Google Business Profile and consistent listings"],
            ["Technical fixes", "Fast pages that Google can crawl and index"],
            ["Reporting", "A short monthly summary in plain English"],
          ],
        },
      },
      {
        h2: "Do we work elsewhere in the UK?",
        body: [
          "Yes. We also help businesses in [Leeds](/en-gb/seo-agency-leeds) and [Manchester](/en-gb/web-design-manchester), and across the UK through our [local SEO services](/en-gb/local-seo-services).",
        ],
      },
      {"h2": "Which Glasgow businesses do we work with?", "body": ["Glasgow mixes financial and professional services, two large universities, a strong creative and events scene around the SEC and the West End, and a big hospitality sector in the Merchant City and Finnieston. Most of our clients are the smaller firms that serve those people: trades, clinics, salons, letting agents, accountants, solicitors and consultants.", "These businesses usually need a handful of strong pages and a complete Google Business Profile, not a large monthly retainer."]},
      {"h2": "Which searches do we target for a Glasgow business?", "body": ["We focus on searches that lead to enquiries:"], "bullets": ["Service plus city: for example \"roofer Glasgow\" or \"physiotherapist Glasgow\".", "Service plus area: \"dentist West End Glasgow\" or \"plumber Southside\".", "Nearby towns you cover, such as Paisley, East Kilbride or Clydebank.", "Near me searches, which rely on your Google Business Profile, reviews and location.", "Pre-purchase questions about price, time and what is included."], "after": ["Before we write anything, we check who ranks today for each search and whether a page like yours can compete."]},
      {"h2": "Do you write for Scottish customers?", "body": ["Yes. Scotland has some rules and terms that differ from England, for example in property, tenancy and legal services, and customers notice when a page clearly was written for somewhere else. We write in UK English, use the terms your Scottish customers use and check facts that differ between Scotland and the rest of the UK before they go on your site."]},
      {"h2": "How does a remote SEO partnership work day to day?", "body": ["You get one point of contact, a shared plan and a short call when it helps. We do the research, writing and technical work, send every new page for your approval and publish it once you are happy. Between calls you can email at any time and we reply within one working day.", "Working remotely means there is no office cost in your quote. You pay for research, pages and fixes, priced in GBP before anything starts."]},
      {"h2": "What should you look for when choosing an SEO partner?", "bullets": ["A plan built on keyword research for your own services and areas, not a generic package.", "Clear answers about who does the work and how you will see it.", "No promise of first place on Google, which nobody can honestly make.", "No bulk links or fake reviews, which can harm your site and your Google Business Profile.", "Monthly reporting from Google Search Console and Analytics, not screenshots of rankings alone.", "A notice period you can live with, not a long lock-in."]},
    ],
    faq: [
      { q: "Do you have an office in Glasgow?", a: "No. We work remotely with Glasgow businesses by email and video call." },
      { q: "Can you help us rank in Edinburgh as well?", a: "Yes, if you serve customers there. We create a separate page only when it has useful local content." },
      { q: "How soon will we see results?", a: "Technical and profile fixes can help within weeks; new pages usually take three to six months." },
      { q: "How much does SEO cost in Glasgow?", a: "You get a written quote in GBP after a free check. See our pricing page." },
      {"q": "Do you work with businesses outside Glasgow, such as in Edinburgh or Aberdeen?", "a": "Yes. We work with businesses across Scotland and the rest of the UK."},
      {"q": "What do you need from us to start?", "a": "Your website address, access to Search Console and Google Business Profile if you have them, and the services and areas you want more work from."},
      {"q": "Will we approve the content?", "a": "Yes. Every page is sent to you before it goes live."},
      {"q": "How do we measure whether SEO is working?", "a": "We track clicks, impressions, enquiries and Google Business Profile calls, and compare them month by month."},
    ],
    ...contactGb(
      "Get a free SEO check for your Glasgow business",
      "Email us your website and the areas you cover. We will reply within one working day.",
      "Free SEO check (Glasgow)",
    ),
  },
  {
    ...GB,
    path: "/en-gb/web-design-manchester",
    serviceType: "Website design",
    metaTitle: "Web Design for Manchester Businesses",
    metaDescription:
      "Web design for Manchester businesses: fast, mobile-friendly websites in WordPress, Shopify or custom code, built with SEO for Greater Manchester searches.",
    h1: "Web Design for Manchester Businesses",
    tagline: "Websites for Manchester firms, designed to bring enquiries and built to rank.",
    intro:
      "We design and build websites for businesses across Manchester and Greater Manchester, from a trade in Stockport to a consultancy in the Northern Quarter. We work remotely, without a local office, and every site is fast, mobile-friendly and set up for SEO from the first page, so it can rank for the local searches your customers make.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Ask for a quote",
    bullets: [
      "Custom websites in WordPress with Elementor, Shopify or code.",
      "Service and area pages planned around Manchester searches.",
      "Mobile-first design that passes Core Web Vitals.",
      "SEO basics, schema and redirects included.",
      "Online shops for businesses that sell products.",
    ],
    sections: [
      {
        h2: "What makes a good website for a Manchester business?",
        body: [
          "Manchester is a busy market for almost every service, so a website has to explain quickly what you do, where you work and how to contact you. The best small business sites have one clear page per service, simple contact options on mobile and pages that answer the questions customers ask before they call.",
          "We plan those pages around the searches people make in Manchester and Greater Manchester, so the site is ready to rank when it launches.",
        ],
      },
      {
        h2: "Which areas do we work with?",
        body: [
          "We build websites for businesses across the city and Greater Manchester, including Salford, Stockport, Trafford, Oldham, Bolton, Bury and Wigan, and districts such as Ancoats, Didsbury and Chorlton.",
        ],
      },
      {
        h2: "How does a website project work?",
        ordered: true,
        body: ["Every project follows the same steps:"],
        bullets: [
          "A call or email about your business and goals.",
          "A page plan and a fixed written quote in GBP.",
          "Design of the homepage and one service page for approval.",
          "Build, content and testing on mobile.",
          "Launch with redirects, Search Console and a short handover.",
        ],
      },
      {
        h2: "Which platform should a Manchester business choose?",
        table: {
          head: ["Platform", "Good fit when"],
          rows: [
            ["WordPress with Elementor", "You want to edit pages yourself and grow the site over time"],
            ["Shopify", "You sell products online"],
            ["Custom code", "Speed, security and full control matter most"],
          ],
        },
        after: ["See our [small business website design](/en-gb/small-business-website-design) page for more detail, or our [SEO agency pages for Leeds](/en-gb/seo-agency-leeds) and [Glasgow](/en-gb/seo-agency-glasgow)."],
      },
      {"h2": "Which Manchester businesses do we build websites for?", "body": ["Manchester's economy is wide: media and digital firms around MediaCityUK in Salford, a large student population, sport, hospitality and retail in the city centre, and thousands of trades and service firms across Greater Manchester. We mostly build for small and medium businesses that need a website which brings calls and enquiries, from a joiner in Stockport to a clinic in Didsbury."]},
      {"h2": "What does every website we build include?", "bullets": ["A page plan based on what your customers search for in Manchester and nearby towns.", "One page per main service, each with its own title, headings and call to action.", "Fast loading on mobile, tested against Core Web Vitals.", "Contact forms that send to your inbox, and click-to-call phone numbers.", "Structured data for your business and services.", "A privacy policy and cookie consent that follow UK rules.", "Google Search Console and Analytics set up at launch."]},
      {"h2": "Can you redesign an existing Manchester website without losing rankings?", "body": ["Yes. Most ranking losses after a redesign come from missing redirects or deleted content. Before we build, we list every page that has traffic or links, keep or improve the content that ranks and set up a 301 redirect from every old URL. After launch we check Search Console every week until the new pages have taken over.", "If you also want ongoing SEO after launch, see our [SEO services for small business](/en-gb/seo-services-for-small-business)."]},
      {"h2": "What content do you need from us?", "body": ["Usually only what you already know best: the services you offer, the areas you cover, how customers reach you and a few photos of real work. We turn that into page copy, ask questions where something is missing and send everything for approval before launch. If you already have text, we edit it for clarity and search."]},
      {"h2": "What happens after the website goes live?", "body": ["We connect Google Search Console and Analytics, submit the sitemap and check that every page is indexed. For the first weeks we watch for errors and fix anything that shows up. You can then update the site yourself, order small changes as needed or continue with SEO to grow traffic. The domain, hosting and site are in your name, and the privacy notice and cookie banner follow UK GDPR and PECR."]},
    ],
    faq: [
      { q: "Do you have an office in Manchester?", a: "No. We work remotely with Manchester businesses by email and video call." },
      { q: "How long does a website take?", a: "A small service website usually takes a few weeks once content is ready." },
      { q: "Will the website be good for SEO?", a: "Yes. Keywords, page structure, speed, schema and redirects are part of every build." },
      { q: "How much does a website cost?", a: "You get a fixed written quote in GBP. See our pricing page for what affects the price." },
      {"q": "Do you work with businesses in Salford and Stockport?", "a": "Yes, and across Greater Manchester."},
      {"q": "Do you write the website content?", "a": "We can write or edit it for SEO, or use your own text."},
      {"q": "Can I update the site myself?", "a": "Yes, on WordPress and Shopify. We show you how at handover."},
    ],
    ...contactGb(
      "Ask for a website quote",
      "Email us what your business does and the pages you need. We will reply within one working day.",
      "Website quote (Manchester)",
    ),
  },
];
