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
          "Technical SEO removes what holds your pages back. It works best together with useful content and a few good links. See our [SEO content writing services](/en-us/seo-content-writing-services) for the content side.",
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
          "Strong location and service pages help a lot. Our [SEO content writing services](/en-gb/seo-content-writing-services) cover the writing if you have no time for it.",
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
  {
    path: "/en-gb/seo-content-writing-services",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    serviceType: "SEO content writing",
    metaTitle: "SEO Content Writing Services for UK Businesses",
    metaDescription:
      "SEO content writing services for UK businesses: service pages, blog posts and guides written in UK English, built on keyword research and ready to rank.",
    h1: "SEO Content Writing Services for UK Businesses",
    tagline: "Service pages, blog posts and guides that answer what your customers search for, written in UK English.",
    intro:
      "SEO content writing services give you pages that rank on Google and turn readers into enquiries. We research what your customers type into Google, look at the pages that already rank, and write content that answers the question first and explains the detail after. Every piece is written by a person, checked against the brief and delivered ready to publish.",
    heroImage: "/img/content-writing-workspace.webp",
    ctaLabel: "Get a free content review",
    bullets: [
      "Service and location pages that explain what you do and why customers should choose you.",
      "Blog posts and guides that answer the questions your customers ask.",
      "Keyword research and a content brief behind every piece.",
      "Titles, meta descriptions, headings and internal links included.",
      "Written in UK English, edited by a person, ready for WordPress or any CMS.",
    ],
    sections: [
      {
        h2: "What are SEO content writing services?",
        body: [
          "SEO content writing is writing web pages so that they match what people search for and answer it better than the pages that rank today. It sits between copywriting and SEO: the words have to persuade a reader, and the structure has to help Google understand what the page is about.",
          "Good SEO content does not repeat a keyword over and over. It covers the topic properly, uses the words your customers use, answers their questions in a clear order and links to the other pages on your site that help them take the next step.",
        ],
      },
      {
        h2: "Which types of content do we write?",
        body: ["We write the content that brings in traffic and enquiries for service businesses:"],
        table: {
          head: ["Content type", "Purpose", "Typical length"],
          rows: [
            ["Service pages", "Rank for what you sell and turn visitors into enquiries", "900 to 1,500 words"],
            ["Location pages", "Rank in the towns and areas you serve, with real local detail", "700 to 1,200 words"],
            ["Blog posts", "Answer questions and lead readers to your services", "1,000 to 2,000 words"],
            ["Guides", "Cover a topic in depth and earn links", "2,000 words or more"],
            ["Existing page rewrites", "Improve pages that rank on page two or have dropped", "Depends on the page"],
          ],
        },
        after: ["Length follows the topic and the pages that already rank, not a fixed word count."],
      },
      {
        h2: "How do we write content that ranks?",
        ordered: true,
        body: ["Every piece goes through the same steps:"],
        bullets: [
          "Keyword research: the main keyword, related terms and the questions people ask.",
          "Search intent: what the people searching want, judged from the pages Google shows today.",
          "Brief: headings, the points to cover, internal links and the call to action.",
          "Writing: the answer first, then the detail, in plain UK English.",
          "On-page SEO: title, meta description, headings, image alt text and schema suggestions.",
          "Edit and check: facts, readability and the brief, before you see it.",
        ],
      },
      {
        h2: "Why does answer-first content work better?",
        body: [
          "Most searchers want an answer quickly. Pages that put the answer in the first paragraph keep readers on the page, and they are easier for Google and AI search tools to quote in featured snippets and AI Overviews.",
          "We write headings as the questions people actually ask and answer each one straight away, then add examples, tables and steps underneath for readers who want more.",
        ],
      },
      {
        h2: "Do you use AI to write the content?",
        body: [
          "We use tools for research, such as finding questions and checking which topics competing pages cover. The writing itself is done and edited by a person, because AI text on its own tends to be generic, can contain mistakes and rarely says anything a competitor has not said already.",
          "What makes content rank and convert is detail only your business has: how you work, what your customers ask, the problems you see every week. We get that from a short call with you and put it into the page.",
        ],
      },
      {
        h2: "Who are our SEO content writing services for?",
        body: ["Content writing helps most when one of these applies:"],
        bullets: [
          "Your website has thin service pages that say little more than the service name.",
          "You rank on page two for important searches and need better pages to move up.",
          "You know you should publish regularly but have no time to write.",
          "You work with an SEO agency or developer and need someone to write the pages.",
          "You want content that also shows up in AI search answers.",
        ],
      },
      {
        h2: "How much do SEO content writing services cost in the UK?",
        body: [
          "The price depends on the type of content, the length, how much research the topic needs and how many pieces you order. A single service page needs a different amount of work from a monthly plan of blog posts.",
          "Send us what you need and you get a written quote in GBP before any writing starts. Every piece includes one round of changes.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Tell us which pages or topics you need and send us your website address.",
      "We review your current content and email you the biggest opportunities within one working day.",
      "You approve a written quote in GBP, and we start with the keyword research and briefs.",
    ],
    faq: [
      { q: "What is SEO content writing?", a: "Writing web pages so that they match what people search for on Google, answer it clearly and are structured so that search engines understand them." },
      { q: "Do you write in UK English?", a: "Yes. We use UK spelling and phrasing, such as optimise and enquiries, and write for UK readers." },
      { q: "Do you do the keyword research?", a: "Yes. Every piece starts with keyword research and a brief, so you know which search it targets and why." },
      { q: "Can you upload the content to our website?", a: "Yes. We can publish to WordPress and most other systems, including headings, images, meta data and internal links." },
      { q: "Is the content written by AI?", a: "No. We use tools for research, but the writing and editing are done by a person, with details from your business." },
      { q: "Can you rewrite our existing pages?", a: "Yes. Improving pages that already rank on page two is often the fastest way to more traffic." },
      { q: "How many changes are included?", a: "One round of changes is included in every piece. More rounds can be agreed in the quote." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. We guarantee content that is researched, written for your customers and built to compete with the pages that rank today." },
    ],
    contactTitle: "Get a free content review",
    contactLead:
      "Email us your website address and the pages or topics you have in mind. We will reply within one working day with the content changes that would make the biggest difference. It is free and there is no commitment.",
    mailSubject: "Free content review (UK content writing)",
  },
  {
    path: "/en-us/seo-content-writing-services",
    hreflang: "en-US",
    ogLocale: "en_US",
    country: "United States",
    serviceType: "SEO content writing",
    metaTitle: "SEO Content Writing Services That Rank and Convert",
    metaDescription:
      "SEO content writing and copywriting services for US businesses: service pages, blog posts and guides based on keyword research, written and edited by people.",
    h1: "SEO Content Writing Services That Rank and Convert",
    tagline: "Researched, human-written content for service businesses that want more organic traffic and more leads.",
    intro:
      "Our SEO content writing services turn your services and expertise into pages that rank on Google and bring in leads. Each piece starts with keyword research and a look at what already ranks, then gets written by a person in clear American English, with the answer up front and the details below. You get content that is ready to publish, not a draft you have to fix.",
    heroImage: "/img/content-writing-workspace.webp",
    ctaLabel: "Get a free content audit",
    bullets: [
      "SEO copywriting for service pages, landing pages and location pages.",
      "Blog posts and long-form guides built around real search demand.",
      "A keyword brief for every piece, shared with you before writing starts.",
      "Optimized titles, meta descriptions, headings and internal links.",
      "Human writing and editing, with details from your business.",
    ],
    sections: [
      {
        h2: "What do SEO content writing services include?",
        body: [
          "SEO content writing services cover the research, writing and optimization of web content that is meant to rank in search. That means choosing the right keyword for each page, understanding what people searching for it expect, and writing a page that meets that need better than the current results.",
          "It also includes the parts readers rarely notice: a title tag that earns the click, headings that follow the questions people ask, internal links to related pages and a clear next step at the end.",
        ],
      },
      {
        h2: "What is the difference between SEO content writing and SEO copywriting?",
        body: [
          "The terms overlap, and many people use them for the same thing. In general, SEO copywriting describes pages that sell, such as service pages and landing pages, while SEO content writing describes pages that inform, such as blog posts and guides.",
          "We do both. A service page needs persuasive copy and proof that you can do the job. A blog post needs a complete, accurate answer and a natural path to your services. Each one gets the style it needs.",
        ],
      },
      {
        h2: "Which content do we write for service businesses?",
        body: ["These are the pieces that usually bring in the most organic leads:"],
        bullets: [
          "Core service pages for each service you sell.",
          "Location pages for the cities and areas you serve, each written separately.",
          "Comparison and pricing guides that help buyers decide.",
          "How-to articles and answers to common customer questions.",
          "Rewrites of existing pages that rank on page two or have lost traffic.",
          "Content for AI search, with clear answers that tools like AI Overviews can quote.",
        ],
      },
      {
        h2: "How does our SEO writing process work?",
        ordered: true,
        body: ["Every piece follows the same process, so quality does not depend on luck:"],
        bullets: [
          "We agree on the target keyword and the goal of the page with you.",
          "We study the top results to see what they cover and what they miss.",
          "We send you a brief with the outline, questions to answer and internal links.",
          "A writer drafts the piece, answer first, using details from your business.",
          "An editor checks facts, readability, SEO elements and the brief.",
          "You review it, request one round of changes and receive the final version.",
        ],
      },
      {
        h2: "How do you make content sound like our business?",
        body: [
          "Before we write, we have a short call or read your notes to learn how you work, who your customers are and the questions they ask. We also look at your existing pages, emails or brochures to match your tone.",
          "Specific details make content trustworthy and hard to copy: how your process works, what a typical project looks like, what customers often get wrong. That is what separates pages that convert from generic text.",
        ],
      },
      {
        h2: "Do you write with AI tools?",
        body: [
          "We use software for research tasks such as collecting questions, checking topic coverage and spotting gaps. The writing and editing are done by people. Text generated by AI alone is usually generic and can include errors, which does not help you rank or win customers.",
          "If your pages also have crawling or speed problems, our [technical SEO services](/en-us/technical-seo-services) fix those first, so the new content can rank.",
        ],
      },
      {
        h2: "How much do SEO content writing services cost?",
        body: [
          "Pricing depends on the type and length of content, the research required and the number of pieces. One service page and a monthly blog plan are priced differently.",
          "You get a written quote in USD before we start, and each piece includes one round of revisions. There is no long contract.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Send us your website and the pages or topics you need.",
      "We review your content and email you the biggest opportunities within one business day.",
      "You approve a written quote in USD, and we start with the keyword briefs.",
    ],
    faq: [
      { q: "What are SEO content writing services?", a: "Research, writing and optimization of web pages, such as service pages and blog posts, so they rank on Google and turn visitors into leads." },
      { q: "Do you offer SEO copywriting for service pages?", a: "Yes. We write service pages, landing pages and location pages that are optimized for search and written to convert." },
      { q: "Who does the keyword research?", a: "We do. Each piece comes with a keyword brief that we share with you before writing starts." },
      { q: "Is your content written by people?", a: "Yes. We use tools for research, but a person writes and edits every piece." },
      { q: "Can you publish the content on our site?", a: "Yes. We can publish to WordPress and most other content management systems, including images, meta data and links." },
      { q: "How long does it take to write a page?", a: "It depends on the length and research needed. The quote includes a delivery date for each piece." },
      { q: "How many revisions are included?", a: "One round of revisions is included with every piece. More can be agreed in the quote." },
      { q: "Do you guarantee first page rankings?", a: "No one can honestly guarantee rankings. We deliver researched content built to compete with the pages that rank today." },
    ],
    contactTitle: "Get a free content audit",
    contactLead:
      "Email us your website and the pages or topics you have in mind. We will reply within one business day with the content changes that would help most. It is free and there is no obligation.",
    mailSubject: "Free content audit (US content writing)",
  },
  {
    path: "/en-gb/saas-seo-agency",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    serviceType: "SaaS SEO",
    metaTitle: "SaaS SEO Agency for B2B Software Companies",
    metaDescription:
      "SaaS SEO agency for UK software companies: keyword research by funnel stage, feature and comparison pages, technical SEO and content that brings in sign-ups.",
    h1: "SaaS SEO Agency for B2B Software Companies",
    tagline: "Organic growth for software companies: the right keywords, the right pages and content that brings in trials and demos.",
    intro:
      "A SaaS SEO agency helps software companies win sign-ups, trials and demo requests from Google instead of paying for every click. We map the searches your buyers make at each stage, from the problem they have to the tools they compare, and build the feature, use case, comparison and guide pages that answer them. You work directly with the people doing the work.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SaaS SEO review",
    bullets: [
      "Keyword research organised by funnel stage and buyer intent.",
      "Feature, use case, integration and comparison pages.",
      "Alternatives and versus pages for your competitors' brand searches.",
      "Technical SEO for marketing sites, docs and app subdomains.",
      "Reporting tied to sign-ups and demos, not just traffic.",
    ],
    sections: [
      {
        h2: "What does a SaaS SEO agency do?",
        body: [
          "A SaaS SEO agency grows the organic traffic of a software company and, more importantly, the share of that traffic that becomes trials, demos and paying customers. The work combines keyword research, page planning, content, technical SEO and links, all shaped by how software is bought.",
          "Software buyers rarely search for a product name first. They search for the problem, then for types of tools, then for comparisons and alternatives. A SaaS SEO plan makes sure you appear at each of those moments with a page that fits.",
        ],
      },
      {
        h2: "How is SaaS SEO different from normal SEO?",
        body: ["Software brings a few challenges that a general SEO plan often misses:"],
        bullets: [
          "Many keywords have small volumes but very high value, so one well placed page can bring in serious revenue.",
          "Buyers compare tools, so alternatives and versus pages are some of the best converting pages you can build.",
          "Product features change often, so content needs a plan to stay accurate.",
          "Marketing sites, help centres, docs and app pages often sit on different subdomains with different rules.",
          "Success is measured in trials, demos and pipeline, not in traffic alone.",
        ],
      },
      {
        h2: "Which pages does a SaaS website need for SEO?",
        body: ["We plan pages by the stage of the buyer journey they serve:"],
        table: {
          head: ["Funnel stage", "Page type", "Example search"],
          rows: [
            ["Bottom", "Alternatives and versus pages", "best alternative to a known tool"],
            ["Bottom", "Feature and integration pages", "invoicing software with Xero integration"],
            ["Middle", "Use case and industry pages", "project management software for agencies"],
            ["Middle", "Comparison and best tools lists", "best help desk software for small teams"],
            ["Top", "Guides and templates", "how to write a customer onboarding plan"],
          ],
        },
        after: ["We usually start at the bottom of the funnel, because those pages bring in sign-ups fastest."],
      },
      {
        h2: "How do we build a SaaS SEO strategy?",
        ordered: true,
        body: ["Every engagement follows the same order:"],
        bullets: [
          "Understand your product, your ideal customers and how they buy.",
          "Research keywords for each funnel stage and check which competitors rank.",
          "Find gaps: searches your competitors win and you have no page for.",
          "Fix technical issues across your marketing site, docs and subdomains.",
          "Build and improve pages in order of expected value.",
          "Track rankings, sign-ups and demos, and adjust every month.",
        ],
      },
      {
        h2: "How do alternatives and comparison pages help?",
        body: [
          "When someone searches for an alternative to a well known tool, they are already looking to buy and are unhappy with what they have. A fair, useful page that explains how your product differs, who it suits better and how easy it is to switch can turn those searches into trials.",
          "We write these pages honestly. Claims about competitors have to be accurate and up to date, both because buyers check and because misleading comparisons can break UK advertising rules.",
        ],
      },
      {
        h2: "Which SaaS companies do we work with?",
        body: ["We work best with these teams:"],
        bullets: [
          "B2B SaaS companies that want organic growth alongside or instead of paid ads.",
          "Startups that have product market fit and need a search plan from scratch.",
          "Teams with a content writer or marketer who need SEO direction.",
          "Products with a clear competitor set that buyers compare against.",
          "Apps and plugins sold through marketplaces such as Shopify or WordPress.",
        ],
      },
      {
        h2: "How much does a SaaS SEO agency cost in the UK?",
        body: [
          "It depends on the size of your site, the number of pages to build and how competitive your category is. Most companies start with an audit and keyword strategy, then move to monthly work on content and technical fixes.",
          "You get a written quote in GBP after a short video call, with a clear list of deliverables and no long contract.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Book a short video call and tell us about your product, customers and goals.",
      "We review your site and competitors and email you the biggest opportunities within one working day.",
      "You approve a written quote in GBP, and we start with the keyword strategy.",
    ],
    faq: [
      { q: "What is a SaaS SEO agency?", a: "An agency that specialises in SEO for software companies, focusing on the searches buyers make and the pages that turn them into trials and demos." },
      { q: "How long does SaaS SEO take to work?", a: "Technical fixes and improvements to existing pages can help within weeks. New pages usually take a few months to reach their position." },
      { q: "Do you write the content?", a: "Yes. We write feature, use case, comparison and guide pages, or brief your in-house writers." },
      { q: "Do you build alternatives and versus pages?", a: "Yes, and we keep them accurate and fair, because buyers check and misleading claims break advertising rules." },
      { q: "Can you work with our developers?", a: "Yes. We write clear tickets for technical fixes, or make the changes ourselves on common platforms." },
      { q: "Do you work with early stage startups?", a: "Yes, once you know who your customers are. Before that, keyword research is less reliable because the product may still change." },
      { q: "How do you measure success?", a: "By organic sign-ups, trials and demo requests, alongside rankings and traffic for the pages we build." },
      { q: "Do you buy links?", a: "No. We earn links through useful content, partners and digital PR, which is safer for your domain." },
    ],
    contactTitle: "Get a free SaaS SEO review",
    contactLead:
      "Email us your website and the competitors you are up against. We will reply within one working day with the biggest search opportunities we see. It is free and there is no commitment.",
    mailSubject: "Free SaaS SEO review (UK)",
  },
  {
    path: "/en-us/saas-seo-consultant",
    hreflang: "en-US",
    ogLocale: "en_US",
    country: "United States",
    serviceType: "SaaS SEO",
    metaTitle: "SaaS SEO Consultant for B2B Software Startups",
    metaDescription:
      "Hire a SaaS SEO consultant who does the work: keyword strategy, comparison and feature pages, technical fixes and content that drives trials and demos.",
    h1: "SaaS SEO Consultant for B2B Software Startups",
    tagline: "Hands-on SEO for software companies, without the overhead of a big agency.",
    intro:
      "A SaaS SEO consultant works with your team to grow trials, demos and sign-ups from organic search. We build the keyword strategy, plan and write the pages that buyers look for, fix technical issues and report on what matters to your pipeline. You talk directly to the people doing the work, and you get a plan built for your product instead of a standard package.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Book a free SaaS SEO call",
    bullets: [
      "A keyword strategy mapped to your funnel and your product.",
      "Bottom of funnel pages first: alternatives, comparisons and features.",
      "Technical SEO for your marketing site, docs and subdomains.",
      "Content written by us or briefs for your writers.",
      "Monthly reporting on organic trials, demos and rankings.",
    ],
    sections: [
      {
        h2: "What does a SaaS SEO consultant do?",
        body: [
          "A SaaS SEO consultant plans and carries out the SEO work that grows a software company's organic pipeline. That covers keyword research, deciding which pages to build, writing or briefing content, fixing technical problems and measuring the results in sign-ups and demos.",
          "Unlike a large agency, a consultant works closely with your team, often joining your Slack and planning sessions, and is directly responsible for the results.",
        ],
      },
      {
        h2: "When should you hire a SaaS SEO consultant instead of an agency?",
        body: ["A consultant is usually the better fit in these situations:"],
        bullets: [
          "You are an early or growth stage startup with a lean marketing team.",
          "You already have a writer or marketer and need strategy and direction.",
          "You want one accountable person instead of account managers and handoffs.",
          "You need flexible support for a few months rather than a long retainer.",
          "Your product is technical and needs someone who learns it properly.",
        ],
      },
      {
        h2: "Which SaaS SEO work do we focus on first?",
        body: ["We start with the work closest to revenue and move up the funnel from there:"],
        table: {
          head: ["Priority", "Work", "Why it comes first"],
          rows: [
            ["1", "Technical fixes on key pages", "Pages that cannot be crawled cannot rank"],
            ["2", "Alternatives and versus pages", "Searchers are ready to switch and buy"],
            ["3", "Feature and integration pages", "Buyers search for the capability they need"],
            ["4", "Use case and industry pages", "Shows fit for specific teams"],
            ["5", "Guides and templates", "Builds awareness and earns links over time"],
          ],
        },
      },
      {
        h2: "How do we work with your team?",
        ordered: true,
        body: ["A typical engagement runs like this:"],
        bullets: [
          "Kickoff call to understand your product, ideal customers, competitors and goals.",
          "Keyword and competitor research, delivered as a page plan ordered by value.",
          "A technical review of your marketing site, docs and subdomains.",
          "Page production: we write the pages or brief your writers and review their drafts.",
          "Weekly or biweekly check-ins in your preferred channel.",
          "A monthly report on rankings, organic trials, demos and next steps.",
        ],
      },
      {
        h2: "How do we choose keywords for a SaaS product?",
        body: [
          "Volume is not the main signal in SaaS. A keyword with 50 searches a month from buyers comparing tools can be worth more than one with 5,000 searches from students. We judge each keyword by intent, fit with your product and how hard it is to rank, checking the actual search results rather than relying on a difficulty score alone.",
          "We also look at the searches your competitors already win and find the gaps where you have a better answer but no page.",
        ],
      },
      {
        h2: "What results can you expect from SaaS SEO?",
        body: [
          "Fixing technical problems and improving existing pages can show results within weeks. New comparison and feature pages often start bringing in trials within a few months, while guides take longer to build traffic and links.",
          "No one can honestly promise specific rankings. What we promise is a clear plan, steady delivery and honest reporting on what is working.",
        ],
      },
      {
        h2: "How much does a SaaS SEO consultant cost?",
        body: [
          "It depends on how much work you need us to do versus your team, how many pages are planned and how competitive your category is. Many startups begin with a fixed price strategy and audit, then continue month by month.",
          "You get a written quote in USD after a short call, with clear deliverables and no long contract.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Book a short video call about your product, customers and growth goals.",
      "We review your site and competitors and email you the top opportunities within one business day.",
      "You approve a written quote in USD, and we start with the keyword strategy.",
    ],
    faq: [
      { q: "What does a SaaS SEO consultant do?", a: "Plans and carries out SEO for software companies: keyword strategy, page planning, content, technical fixes and reporting tied to trials and demos." },
      { q: "Is a consultant better than an agency for SaaS?", a: "For lean startups and teams that already have writers, a consultant is often more flexible and more hands-on. Larger teams with many channels may prefer an agency." },
      { q: "Do you write content or only plan it?", a: "Both. We write pages ourselves or brief and review your writers, depending on your team." },
      { q: "Do you work with US SaaS companies?", a: "Yes. We work remotely with software companies across the United States and meet by video call." },
      { q: "How quickly will we see results?", a: "Technical fixes and page improvements can help within weeks. New pages usually take a few months to rank." },
      { q: "Do you need access to our analytics?", a: "Read access to Google Search Console and Google Analytics 4 helps us measure organic trials and demos accurately." },
      { q: "Can you help with SEO for a Shopify or WordPress app?", a: "Yes. App listings and marketplace pages follow similar principles, and we can plan both your website and your listing." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. We commit to a clear plan, consistent work and transparent reporting." },
    ],
    contactTitle: "Book a free SaaS SEO call",
    contactLead:
      "Email us your website and the competitors you want to beat. We will reply within one business day with the biggest opportunities we see and a time for a short call. It is free and there is no obligation.",
    mailSubject: "Free SaaS SEO call (US consultant)",
  },
];

export const getEnPage = (path) => EN_PAGES.find((p) => p.path === path);
