// English money pages, one folder per country (/en-gb, /en-us, /en-ca), rendered by EnServiceView.
// Each page targets one keyword from seo/portfolio/04-services-keyword-map-2026-12-24.md and is written
// for its own market: UK English for /en-gb/, US English for /en-us/, Canadian English for /en-ca/.
// No prices, reviews, logos or results that we cannot show. Add a page here and a route file under src/app/{folder}/... to publish it.
export const EN_PAGES = [
  {
    path: "/en-us/technical-seo-services",
    hreflang: "en-US",
    ogLocale: "en_US",
    country: "United States",
    serviceType: "Technical SEO",
    metaTitle: "Technical SEO Services for Small and Mid-Size Websites",
    metaDescription:
      "Technical SEO services for US websites: crawl and index fixes, site speed, Core Web Vitals, schema and site structure. A prioritized plan and the fixes done.",
    h1: "Technical SEO Services That Fix What Holds Your Site Back",
    tagline: "We find the technical problems that stop Google from crawling and ranking your pages, then fix them in order of impact.",
    intro:
      "Technical SEO services make sure search engines can find, crawl, understand and index every page that matters on your website. We audit your site, rank every issue by its effect on traffic, and then fix the problems ourselves or hand clear tickets to your developer. You get plain answers, not a 300 page export from a tool.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free technical SEO check",
    bullets: [
      "A technical SEO audit with every issue ranked by impact.",
      "Crawling and indexing fixes: robots.txt, sitemaps, canonicals and redirects.",
      "Site speed and Core Web Vitals on mobile and desktop.",
      "Schema markup and a site structure Google can follow.",
      "Fixes done by us on WordPress, Shopify and custom sites, or tickets for your developer.",
    ],
    sections: [
      {
        h2: "What are technical SEO services?",
        body: [
          "Technical SEO services cover everything about a website that affects how search engines reach and read it, as opposed to the words on the page or the links pointing to it. If Google cannot crawl a page, it cannot rank it, however good the content is.",
          "In practice that means checking which pages Google has indexed and why others are left out, how fast pages load on a phone, whether duplicate URLs split your rankings, whether structured data is valid and whether your internal links send authority to the pages that make you money.",
        ],
      },
      {
        h2: "Which technical SEO problems do we fix?",
        body: ["These are the issues we find most often on small and mid-size business websites:"],
        table: {
          head: ["Problem", "What it causes", "How we fix it"],
          rows: [
            ["Pages not indexed", "Important pages never show in search", "Check Search Console reports, remove noindex and blocks, improve internal links"],
            ["Duplicate URLs", "Rankings split between several versions of a page", "Canonical tags, redirects and clean URL parameters"],
            ["Slow pages", "Poor Core Web Vitals and visitors who leave", "Image compression, caching, fewer scripts and theme fixes"],
            ["Broken redirects", "Lost link value after a redesign or migration", "Redirect map with one clean 301 per old URL"],
            ["Missing or broken schema", "No rich results and weaker understanding", "Valid JSON-LD for the business, services, articles and FAQs"],
            ["Weak site structure", "Key pages buried several clicks deep", "Flatter navigation, hub pages and contextual internal links"],
          ],
        },
      },
      {
        h2: "What is included in a technical SEO audit?",
        body: ["Every audit covers the same checks, so nothing important is missed:"],
        bullets: [
          "Indexing: Search Console coverage, robots.txt, XML sitemaps and noindex tags.",
          "Crawl health: status codes, redirect chains, broken links and orphan pages.",
          "Duplicate content: canonical tags, URL parameters, http and https, www and non www versions.",
          "Speed: Core Web Vitals from real users and lab tests on mobile.",
          "Mobile usability: layout, tap targets and content that differs from desktop.",
          "Structured data: errors and missed opportunities in schema markup.",
          "Site architecture: click depth, internal links and anchor text.",
          "JavaScript rendering: whether Google sees the same content your visitors see.",
        ],
        after: [
          "You get the findings as a prioritized list in plain English, with what to fix first, why it matters and who should do it.",
        ],
      },
      {
        h2: "How do our technical SEO services work?",
        ordered: true,
        body: ["We follow the same order on every project, because the early steps decide which fixes are worth the most:"],
        bullets: [
          "Access: read access to Google Search Console and Google Analytics 4, and a staging site if you have one.",
          "Audit: a full crawl plus a manual review of templates, key pages and Search Console data.",
          "Plan: every issue ranked by expected impact and effort, agreed with you before work starts.",
          "Fixes: we make the changes, or write clear tickets with examples for your developer.",
          "Checks: we confirm each fix in Search Console and track crawl stats, indexing and speed.",
          "Report: a short written summary of what changed and what comes next.",
        ],
      },
      {
        h2: "Which platforms do we work on?",
        body: [
          "We work on WordPress, WooCommerce, Shopify and custom sites built with frameworks such as Next.js. Each platform has its own traps. WordPress sites often slow down because of plugins and heavy themes, Shopify creates duplicate product URLs through collections, and JavaScript sites can hide content from Google if they render it only in the browser.",
          "Because we also build websites, we can make most fixes ourselves instead of only pointing at them.",
        ],
      },
      {
        h2: "Who are technical SEO services for?",
        body: ["Technical SEO helps most when one of these sounds familiar:"],
        bullets: [
          "Businesses whose traffic dropped after a redesign, a platform change or a Google update.",
          "Sites with many pages that Search Console reports as crawled or discovered but not indexed.",
          "Websites that feel slow on a phone or fail Core Web Vitals.",
          "Companies planning a migration that want to keep their rankings.",
          "Teams with a developer who need a clear, ranked list of what to change.",
        ],
      },
      {
        h2: "How long does technical SEO take to show results?",
        body: [
          "Some fixes show within days, such as removing an accidental noindex tag or fixing a blocked section in robots.txt. Most changes need Google to recrawl the affected pages, which usually takes a few weeks on a small site and longer on a large one.",
          "Technical SEO removes what holds your pages back. It works best together with useful content and a few good links, which we can also help with.",
        ],
      },
      {
        h2: "How much do technical SEO services cost?",
        body: [
          "The price depends on the size of your site, the platform and how many fixes we make ourselves. Most clients start with a one time audit and decide afterwards whether they want us to carry out the fixes or keep the site healthy every month.",
          "After a short video call you get a written quote in USD that lists exactly what is included. You only pay for work you have approved, and there is no long contract.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Send us your website address and tell us what worries you, for example a traffic drop or slow pages.",
      "We run a free first check and email you the most important issues within one business day.",
      "If you want the full audit or the fixes, you get a written quote before any work starts.",
    ],
    faq: [
      { q: "What are technical SEO services?", a: "Work on the parts of a website that affect how search engines crawl, index and understand it: indexing, site speed, duplicate URLs, redirects, schema and site structure." },
      { q: "What is the difference between technical SEO and on-page SEO?", a: "On-page SEO is about the content and keywords on each page. Technical SEO is about the site as a whole and whether Google can reach and read those pages in the first place." },
      { q: "Do I need a technical SEO audit?", a: "If your traffic dropped, pages are not indexed, the site is slow or you are planning a redesign or migration, an audit shows what to fix first." },
      { q: "Can you make the fixes or only find them?", a: "Both. We fix issues ourselves on WordPress, WooCommerce, Shopify and Next.js sites, or write clear tickets for your developer." },
      { q: "Do you need access to my website?", a: "For the first check we only need the address. For a full audit we ask for read access to Google Search Console and Google Analytics 4." },
      { q: "How long does a technical SEO audit take?", a: "It depends on the size of the site. The free first check arrives within one business day, and the quote for a full audit includes a timeline." },
      { q: "Will technical SEO alone get me to the top of Google?", a: "No one can honestly promise rankings. Technical SEO removes what holds your pages back, and it works best together with good content and links." },
      { q: "Do you work with companies across the United States?", a: "Yes. We work remotely with businesses in every state and meet by video call." },
    ],
    contactTitle: "Get a free technical SEO check",
    contactLead:
      "Email us your website address and what you would like to fix. We will reply within one business day with the most important technical issues we see. It is free and there is no obligation.",
    mailSubject: "Free technical SEO check (US)",
  },
  {
    path: "/en-gb/local-seo-services",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    serviceType: "Local SEO",
    metaTitle: "Local SEO Services for UK Service Businesses",
    metaDescription:
      "Local SEO services for UK businesses: Google Business Profile optimisation, local pages, citations and reviews, so nearby customers find you on Google and Maps.",
    h1: "Local SEO Services for UK Service Businesses",
    tagline: "Get found by customers in your area on Google Search and Google Maps.",
    intro:
      "Local SEO services help your business appear when people nearby search for what you do, such as a plumber in Leeds or an accountant near them. We optimise your Google Business Profile, build pages for the towns you serve, tidy up your business listings and help you earn genuine reviews, so more of those searches turn into calls and enquiries.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free local SEO check",
    bullets: [
      "Google Business Profile optimisation: categories, services, areas and photos.",
      "Location pages with real local detail for the towns you cover.",
      "Consistent name, address and phone number across UK directories.",
      "A simple way to ask happy customers for Google reviews.",
      "Monthly reporting on calls, direction requests and rankings in your area.",
    ],
    sections: [
      {
        h2: "What are local SEO services?",
        body: [
          "Local SEO services improve how your business shows up in searches with a local intent. Those are searches that include a town, a postcode or words like near me, and searches where Google simply knows the person wants someone close by. For most of them Google shows a map with three businesses, called the local pack, above the normal results.",
          "Getting into that map, and ranking well in the results under it, depends on three things: how relevant your business is to the search, how close you are to the person searching and how prominent your business looks online. Local SEO works on the first and the last, because you cannot move your premises.",
        ],
      },
      {
        h2: "What do our local SEO services include?",
        body: ["Every plan is built from the same parts, weighted to what your business needs most:"],
        table: {
          head: ["Service", "What we do", "Why it matters"],
          rows: [
            ["Google Business Profile", "Right primary and extra categories, services, service areas, hours, photos and regular posts", "The profile is what appears in the map pack"],
            ["Location pages", "A page for each main town or area you serve, with real local information", "Ranks for searches such as electrician in Bristol"],
            ["Citations", "Consistent business details on UK directories such as Yell, Thomson Local and trade sites", "Builds trust in your name, address and phone number"],
            ["Reviews", "A review request process and help replying to reviews", "Reviews affect both rankings and whether people call"],
            ["On-page local SEO", "Titles, headings, local schema and contact details on your website", "Connects your website to your profile"],
            ["Tracking", "Calls, direction requests, enquiries and rankings by area", "Shows what the work brings in"],
          ],
        },
      },
      {
        h2: "How do we optimise your Google Business Profile?",
        body: [
          "Your Google Business Profile is often the first thing a local customer sees, before your website. We check that it is verified and owned by you, choose the primary category that matches your main service, add secondary categories and every service you offer, and set service areas that reflect where you really work.",
          "We add real photos of your work, your team and your premises, write a clear description, keep opening hours up to date and publish short posts about offers or recent jobs. We never create fake listings or addresses, because Google suspends them and the risk is not worth it.",
        ],
      },
      {
        h2: "Why do location pages need real local information?",
        body: [
          "A page that only swaps the town name in the same text is called a doorway page, and Google ignores or penalises it. A good location page shows that you actually work in that area: the jobs you do there, how quickly you can get there, the parts of town you cover, local rules or common problems, and how people there can contact you.",
          "We only build pages for areas where there are real searches and where you really serve customers, and we write each one separately.",
        ],
      },
      {
        h2: "How do citations and reviews help local rankings?",
        body: [
          "Citations are mentions of your business name, address and phone number on other websites. When those details match everywhere, Google is more confident that your business is real and where it says it is. Mismatched details, such as an old address on a directory, weaken that trust.",
          "Reviews matter for two reasons. They are one of the signals Google uses for local rankings, and they are what people read before they choose who to call. We help you ask customers for reviews in a simple, honest way. We never buy or write reviews, because that breaks Google's rules and UK consumer law.",
        ],
      },
      {
        h2: "Which businesses do local SEO services suit?",
        body: ["Local SEO works for any business whose customers are in a specific area:"],
        bullets: [
          "Trades and home services: plumbers, electricians, roofers, builders and cleaners.",
          "Professional services: accountants, solicitors, estate agents and consultants.",
          "Health and beauty: clinics, dentists, physiotherapists, salons and barbers.",
          "Shops, cafés and restaurants that want more people through the door.",
          "Businesses with several branches that need each location to rank on its own.",
        ],
      },
      {
        h2: "How long does local SEO take?",
        body: [
          "Fixes to your Google Business Profile and website can make a difference within a few weeks. Ranking in the map pack in a competitive town usually takes several months of steady work on reviews, citations and local pages.",
          "We show you the progress every month, area by area, so you can see where you are moving and where you are not.",
        ],
      },
      {
        h2: "How much do local SEO services cost in the UK?",
        body: [
          "It depends on how many locations and services you have and how competitive your area is. A single location trade business needs less work than a firm with five branches in big cities.",
          "After a short video call you get a written quote in GBP with exactly what is included each month. There is no long contract, and you only pay for work you have agreed to.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Send us your business name, website and the towns you want to be found in.",
      "We check your Google Business Profile, website and listings and email you the main issues within one working day.",
      "If you want our help, you get a written quote in GBP before any work starts.",
    ],
    faq: [
      { q: "What is local SEO?", a: "Local SEO is the work that helps a business appear in local searches on Google and Google Maps, through its Google Business Profile, its website, citations and reviews." },
      { q: "What is the difference between local SEO and normal SEO?", a: "Normal SEO aims to rank a website across a whole country or topic. Local SEO focuses on searches in a specific area and on the map results, where your Google Business Profile matters as much as your website." },
      { q: "Do I need a website for local SEO?", a: "A Google Business Profile can rank without one, but a website with good local pages makes your profile stronger and gives customers more reasons to contact you." },
      { q: "Can you get my business into the Google map pack?", a: "No one can honestly guarantee a place in the map pack, because distance to the searcher plays a part. We improve everything you can control: relevance, reviews and how prominent your business looks online." },
      { q: "Do you work with businesses that visit customers rather than have a shop?", a: "Yes. Service area businesses can hide their address and set the areas they cover instead. We set this up correctly in your profile." },
      { q: "Do you buy or write reviews?", a: "No. Fake reviews break Google's rules and UK consumer law. We help you ask real customers in a simple way." },
      { q: "Can you help a business with several locations?", a: "Yes. Each location gets its own profile and its own page on your website, so each one can rank in its own area." },
      { q: "Where in the UK do you work?", a: "We work remotely with businesses across England, Scotland, Wales and Northern Ireland and meet by video call." },
    ],
    contactTitle: "Get a free local SEO check",
    contactLead:
      "Email us your business name, website and the towns you want to be found in. We will reply within one working day with the most important fixes for your Google Business Profile and website. It is free and there is no commitment.",
    mailSubject: "Free local SEO check (UK)",
  },
  {
    path: "/en-ca/local-seo-company",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    serviceType: "Local SEO",
    metaTitle: "Local SEO Company for Canadian Small Businesses",
    metaDescription:
      "Local SEO company for Canadian businesses: Google Business Profile, city pages, citations and reviews, so customers in your city find you on Google and Maps.",
    h1: "Local SEO Company for Canadian Small Businesses",
    tagline: "Help customers in your city find you on Google Search and Google Maps.",
    intro:
      "We are a small local SEO company working with Canadian service businesses. We optimize your Google Business Profile, build pages for the cities and neighbourhoods you serve, clean up your listings on Canadian directories and help you earn genuine reviews, so more local searches turn into calls, bookings and visits.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free local SEO check",
    bullets: [
      "Google Business Profile optimization for each location.",
      "City and neighbourhood pages with real local detail.",
      "Consistent listings on Canadian directories and industry sites.",
      "A simple review process that follows Google's rules.",
      "Pages in English, with French pages where your customers need them.",
    ],
    sections: [
      {
        h2: "What does a local SEO company do?",
        body: [
          "A local SEO company helps your business show up when people nearby search for your services, both in the map results and in the regular results below them. The work covers your Google Business Profile, your website, your listings on other sites and your reviews.",
          "Google decides local rankings by relevance, distance and prominence. Distance depends on where the searcher is, so our work focuses on making your business as relevant and as prominent as possible in the areas you serve.",
        ],
      },
      {
        h2: "What is included in our local SEO services?",
        body: ["Each plan combines these parts, weighted to your business and your market:"],
        table: {
          head: ["Service", "What we do", "Result for you"],
          rows: [
            ["Google Business Profile", "Categories, services, service areas, hours, photos, posts and questions", "A stronger listing in the map pack"],
            ["City pages", "A page for each city or neighbourhood you really serve, written separately", "Rankings for searches such as roofer in Calgary"],
            ["Citations", "Accurate details on Canadian directories, industry sites and data aggregators", "More trust in your business details"],
            ["Reviews", "A review request process and help with replies", "Better rankings and more people who choose you"],
            ["Website local SEO", "Local titles, headings, schema and contact details", "A website that supports your profile"],
            ["Reporting", "Calls, direction requests, enquiries and rankings by city", "Clear proof of what the work brings in"],
          ],
        },
      },
      {
        h2: "How do we choose which cities and neighbourhoods to target?",
        body: [
          "We start with keyword research for each city you serve and look at how many people search there, who already ranks and how strong those businesses are. In many Canadian cities the local results are held by small sites and directory listings, which makes them realistic to win.",
          "We only build a page for an area where you really work and where people search. A page for every suburb with the same text is a doorway page, and Google filters it out.",
        ],
      },
      {
        h2: "Do you offer local SEO in French for Quebec?",
        body: [
          "Yes, where your customers search in French. In Quebec, and for many businesses in Ottawa, Gatineau and New Brunswick, French pages and a French version of your business details can win searches that English pages miss. Quebec's language rules also apply to many business websites there.",
          "We plan French pages from French keyword research, not from a word for word translation, and we connect the English and French versions so Google shows the right one.",
        ],
      },
      {
        h2: "How do reviews and citations help a Canadian business rank?",
        body: [
          "Citations are mentions of your business name, address and phone number on sites such as Yellow Pages Canada, Yelp, industry directories and your local chamber of commerce. When they match everywhere, Google trusts your details more.",
          "Reviews are a ranking signal and a deciding factor for customers. We help you ask real customers for reviews and reply to them well. We never buy or write reviews, because it breaks Google's rules and Canada's Competition Act treats fake reviews as misleading advertising.",
        ],
      },
      {
        h2: "Which businesses do we help with local SEO?",
        body: ["We work with businesses whose customers come from a specific city or region:"],
        bullets: [
          "Home services: plumbers, electricians, HVAC, roofers, landscapers and cleaners.",
          "Professional services: accountants, lawyers, realtors and consultants.",
          "Health and wellness: clinics, dentists, physiotherapists and massage therapists.",
          "Restaurants, cafés and local shops.",
          "Businesses with several locations across one or more provinces.",
        ],
      },
      {
        h2: "How do you choose the right local SEO company?",
        ordered: true,
        body: ["Ask these questions before you sign with any local SEO company, including us:"],
        bullets: [
          "Who will do the work, and will I talk to that person directly?",
          "What will you do in the first three months, step by step?",
          "Will I own my Google Business Profile, website and all accounts?",
          "How do you get reviews and links, and do you buy them?",
          "How will you show me what the work brings in?",
        ],
        after: ["Be careful with any company that guarantees first place in the map pack or wants to create listings at addresses where you do not work."],
      },
      {
        h2: "How much does local SEO cost in Canada?",
        body: [
          "The cost depends on the number of locations, services and cities, and on how much competition there is in your market. After a short video call you get a written quote in CAD with exactly what is included.",
          "There is no long contract, and you only pay for work you have approved.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Send us your business name, website and the cities you want to be found in.",
      "We check your profile, website and listings and email you the main issues within one business day.",
      "If you want our help, you get a written quote in CAD before any work starts.",
    ],
    faq: [
      { q: "What does a local SEO company do?", a: "It helps your business appear in local searches on Google and Google Maps by improving your Google Business Profile, website, listings and reviews." },
      { q: "How long does local SEO take in Canada?", a: "Profile and website fixes can help within a few weeks. Ranking well in a competitive city usually takes several months of steady work." },
      { q: "Do you work in French?", a: "Yes. We plan French pages from French keyword research for businesses in Quebec and other French speaking markets." },
      { q: "Can you guarantee a place in the Google map pack?", a: "No one can honestly guarantee that, because the searcher's location plays a part. We improve everything you can control." },
      { q: "Do I need a separate page for every city?", a: "Only for cities where you really serve customers and where people search for your service. Each page needs its own local information." },
      { q: "Do you buy reviews?", a: "No. Fake reviews break Google's rules and can be misleading advertising under the Competition Act. We help you get real reviews." },
      { q: "Can you help a business with several locations?", a: "Yes. Each location gets its own profile, its own page and its own reporting." },
      { q: "Where in Canada do you work?", a: "We work remotely with businesses in every province and territory and meet by video call." },
    ],
    contactTitle: "Get a free local SEO check",
    contactLead:
      "Email us your business name, website and the cities you want to rank in. We will reply within one business day with the most important fixes. It is free and there is no obligation.",
    mailSubject: "Free local SEO check (Canada)",
  },
];

export const getEnPage = (path) => EN_PAGES.find((p) => p.path === path);
