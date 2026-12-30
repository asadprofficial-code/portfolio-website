import { EN_FULL_GB } from "@/data/enFullGb";
import { EN_FULL_US } from "@/data/enFullUs";
import { EN_FULL_CA } from "@/data/enFullCa";
import { EN_GLOBAL } from "@/data/enGlobal";
import { EN_ARTICLES } from "@/data/enArticles";
import { isLive } from "@/lib/publish";
import { PRICING_PAGES } from "@/data/pricing";
import { AI_PAGES } from "@/data/aiSearch";
import { PERSON_PAGES } from "@/data/people";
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
  // ---------- Market homes, about and contact pages (batch 3) ----------
  {
    path: "/en-gb",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    schemaType: "WebPage",
    metaTitle: "SEO Consultant for UK Small Businesses",
    metaDescription:
      "SEO consultant for UK small businesses: local SEO, content and AI search (AEO and GEO) for Google and ChatGPT, with written quotes in GBP.",
    h1: "SEO Consultant for UK Small Businesses",
    tagline: "Hands-on SEO from a small team: you speak to the people who do the work.",
    intro:
      "An SEO consultant helps your business get more customers from Google by finding what holds your website back and fixing it in the right order. We are a small SEO consultancy working remotely with UK businesses. You get a plan built for your site, plain English reports and a written quote in GBP before any work starts. We also prepare your pages for AI search, so Google AI Overviews and ChatGPT can understand and mention your business.",
    heroImage: "/img/homepage-hero.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "One point of contact who knows your website and your goals.",
      "A prioritised plan instead of a fixed package.",
      "SEO and web development in one team, so fixes actually get made.",
      "Written quotes in GBP and no long contracts.",
      "Replies within one working day.",
    ],
    sections: [
      {
        h2: "What does an SEO consultant do?",
        body: [
          "An SEO consultant studies your website, your customers' searches and the businesses that rank above you, then decides what will bring in the most traffic and enquiries for the effort. The work usually covers technical fixes, better service and location pages, content and links.",
          "The difference from a large agency is how close you are to the work. A consultant learns your business, talks to you directly and is responsible for the results, without account managers in between.",
        ],
      },
      {
        h2: "Do you help businesses show up in AI search?",
        body: [
          "Yes. More buyers now ask Google AI Overviews, ChatGPT and Perplexity before they visit a website. Answer engine optimisation (AEO) and generative engine optimisation (GEO) help those tools find your business, understand what you offer and mention or link to you in their answers. See our [AI SEO agency](/en-gb/ai-seo-agency), or read about [AEO](/en-gb/answer-engine-optimisation-services) and [GEO](/en-gb/generative-engine-optimisation-agency).",
          "AI search builds on good SEO, so it is part of every plan rather than a separate product. The work covers:",
        ],
        bullets: [
          "Answer-first pages: each question your buyers ask gets a short, clear answer before the detail.",
          "Structured data (schema) so search engines and AI tools read your services and location correctly.",
          "FAQ sections built from the questions your customers really ask.",
          "The same business details on your website, Google Business Profile and directories.",
          "Checks that AI crawlers can reach your site, and regular checks of how AI tools describe your business.",
        ],
      },
      {
        h2: "Which SEO services do we offer in the UK?",
        body: ["These are the services we offer to UK businesses today:"],
        bullets: [
          "[Local SEO services](/en-gb/local-seo-services): Google Business Profile, location pages, citations and reviews.",
          "[SEO content writing services](/en-gb/seo-content-writing-services): service pages, blog posts and guides in UK English.",
          "[SaaS SEO agency](/en-gb/saas-seo-agency): keyword strategy, comparison and feature pages for software companies.",
          "SEO audits and technical SEO: indexing, site speed and structure, included in every plan.",
          "AI search optimisation (AEO and GEO): answer-first pages, schema and FAQs so Google AI Overviews and ChatGPT can quote you.",
          "Web design and development: WordPress and custom websites built to rank from day one.",
        ],
      },
      {
        h2: "Why work with a consultant instead of a large agency?",
        bullets: [
          "You talk to the people who plan and do the work.",
          "You pay for work on your site, not for a large sales team.",
          "Your plan is built from your data, not copied from a template.",
          "Changes happen quickly because there are no handoffs.",
          "You keep ownership of every account, page and report.",
        ],
        body: ["Small businesses often get more from a consultant for these reasons:"],
      },
      {
        h2: "How do we start an SEO project?",
        ordered: true,
        body: ["Every project starts the same way:"],
        bullets: [
          "A short video call about your business, your customers and your goals.",
          "A review of your website, Google Search Console data and the competitors that rank above you.",
          "A prioritised plan and a written quote in GBP.",
          "Work on the changes with the biggest impact first, with a report every month.",
        ],
      },
      {
        h2: "Which businesses do we help?",
        body: [
          "We mostly work with small and growing businesses that sell a service: trades, clinics, professional services, agencies and software companies. Many of them have a website that looks fine but brings in few enquiries from Google.",
          "We work remotely with businesses across England, Scotland, Wales and Northern Ireland, and all meetings take place by video call.",
        ],
      },
      {
        h2: "What can you expect from SEO?",
        body: [
          "Technical fixes and better pages can show results within weeks. New pages and content usually take a few months to reach their position, depending on how competitive your market is.",
          "No one can honestly promise first place on Google. We promise a clear plan, steady work and honest monthly reporting on clicks, rankings and enquiries.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website address and what you want to improve.",
      "We review your site and reply within one working day with the most important fixes.",
      "If you want our help, you get a written quote in GBP before any work starts.",
    ],
    faq: [
      { q: "What is an SEO consultant?", a: "A specialist who plans and carries out the work that helps a website rank higher on Google, from technical fixes to content and links." },
      { q: "How much does an SEO consultant cost in the UK?", a: "It depends on your website and what needs doing. You get a written quote in GBP after a short call, and you only pay for work you approve." },
      { q: "Do you work with businesses outside London?", a: "Yes. We work remotely with businesses anywhere in the UK and meet by video call." },
      { q: "Can you also build or fix our website?", a: "Yes. We build and fix WordPress and custom websites, so SEO changes do not wait for another supplier." },
      { q: "Do you offer contracts?", a: "We do not require long contracts. The quote sets out what is included and for how long." },
      { q: "What are AEO and GEO?", a: "AEO (answer engine optimisation) and GEO (generative engine optimisation) are the work that helps AI tools such as Google AI Overviews and ChatGPT find, understand and mention your business. They build on SEO rather than replace it." },
      { q: "Can you guarantee that ChatGPT will recommend us?", a: "No. Nobody controls what AI tools say. We make your site clear, accurate and easy to quote, and we check regularly how AI tools describe you." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. We guarantee clear work and honest reporting." },
    ],
    contactTitle: "Get a free SEO check",
    contactLead:
      "Email us your website address and what you would like to improve. We will reply within one working day with the most important fixes. It is free and there is no commitment.",
    mailSubject: "Free SEO check (UK)",
  },
  {
    path: "/en-us",
    hreflang: "en-US",
    ogLocale: "en_US",
    country: "United States",
    schemaType: "WebPage",
    metaTitle: "SEO Consultant for Small and Growing US Businesses",
    metaDescription:
      "SEO consultant for US businesses: technical SEO, content, SaaS SEO and AI search (AEO and GEO) for Google and ChatGPT, with quotes in USD.",
    h1: "SEO Consultant for Small and Growing US Businesses",
    tagline: "Strategy and hands-on work from one small team, with no account managers in between.",
    intro:
      "We are a small SEO consultancy that helps US businesses win more customers from organic search. We find what stops your site from ranking, fix it in order of impact and build the pages your buyers are looking for. You work directly with the people doing the work, and you get a written quote in USD before anything starts. We also prepare your pages for AI search, so Google AI Overviews and ChatGPT can understand and mention your business.",
    heroImage: "/img/homepage-hero.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Direct access to the people who plan and do your SEO.",
      "A plan prioritized by impact, not a one-size-fits-all package.",
      "Technical fixes, content and web development under one roof.",
      "Written quotes in USD with no long-term contract.",
      "Replies within one business day.",
    ],
    sections: [
      {
        h2: "What does an SEO consultant do for a business?",
        body: [
          "An SEO consultant figures out why your website is not getting the search traffic it should and what will change that fastest. That means auditing the site, researching the searches your customers make, studying the competitors who rank and then carrying out or directing the work.",
          "A good consultant measures success in leads and sales, not just rankings, and explains every recommendation in plain language.",
        ],
      },
      {
        h2: "Do you help businesses show up in AI search?",
        body: [
          "Yes. More buyers now ask Google AI Overviews, ChatGPT and Perplexity before they visit a website. Answer engine optimization (AEO) and generative engine optimization (GEO) help those tools find your business, understand what you offer and mention or link to you in their answers. See our [AI SEO services](/en-us/ai-seo-services), or read about [AEO](/en-us/aeo-services) and [GEO](/en-us/generative-engine-optimization-services).",
          "AI search builds on good SEO, so it is part of every plan rather than a separate product. The work covers:",
        ],
        bullets: [
          "Answer-first pages: each question your buyers ask gets a short, clear answer before the detail.",
          "Structured data (schema) so search engines and AI tools read your services and location correctly.",
          "FAQ sections built from the questions your customers really ask.",
          "The same business details on your website, Google Business Profile and directories.",
          "Checks that AI crawlers can reach your site, and regular checks of how AI tools describe your business.",
        ],
      },
      {
        h2: "Which SEO services do we offer in the US?",
        body: ["Our services for US businesses:"],
        bullets: [
          "[Technical SEO services](/en-us/technical-seo-services): crawling, indexing, site speed, schema and site structure.",
          "[SEO content writing services](/en-us/seo-content-writing-services): service pages, landing pages and articles written by people.",
          "[SaaS SEO consultant](/en-us/saas-seo-consultant): keyword strategy and comparison, feature and use case pages for software.",
          "SEO audits: a full review with a prioritized list of fixes.",
          "AI search optimization (AEO and GEO): answer-first pages, schema and FAQs so Google AI Overviews and ChatGPT can quote you.",
          "Web design and development: fast WordPress and custom sites built with SEO in mind.",
        ],
      },
      {
        h2: "When does it make sense to hire an SEO consultant?",
        body: ["Businesses usually reach out to us at one of these moments:"],
        bullets: [
          "Traffic or leads from Google have dropped and nobody knows why.",
          "A new website is planned and you want to keep your rankings.",
          "Your team writes content but it does not rank.",
          "You pay for ads and want a channel that does not stop when the budget does.",
          "You have outgrown do-it-yourself SEO but do not need a large agency.",
        ],
      },
      {
        h2: "How do we work with clients?",
        ordered: true,
        body: ["Our process is simple and the same for every client:"],
        bullets: [
          "A short video call to understand your business and goals.",
          "An audit of your site, Google Search Console data and top competitors.",
          "A prioritized plan and a written quote in USD.",
          "Hands-on work with a short report every month.",
        ],
      },
      {
        h2: "Where are our clients?",
        body: [
          "We work remotely with businesses across the United States and meet by video call. Most of our clients are small and mid-size service businesses and software companies that want steady growth from organic search.",
        ],
      },
      {
        h2: "How long does SEO take to work?",
        body: [
          "Technical fixes can show results within weeks. New pages usually take a few months to rank, longer in competitive markets. We report progress every month so you can see what is moving.",
          "No one can honestly guarantee a number one ranking, and we never will. We commit to clear priorities, steady delivery and honest reporting.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website and what you want to improve.",
      "We review your site and reply within one business day with the top issues we see.",
      "If you want our help, you get a written quote in USD before any work starts.",
    ],
    faq: [
      { q: "What does an SEO consultant do?", a: "Audits your website, researches your customers' searches and competitors, and plans and carries out the work that helps you rank and win leads." },
      { q: "How much does an SEO consultant cost?", a: "It depends on the size of your site and the work needed. You get a written quote in USD after a short call." },
      { q: "Do you work with clients in every state?", a: "Yes. We work remotely with businesses across the US and meet by video call." },
      { q: "Can you make technical changes to our website?", a: "Yes. We work on WordPress, Shopify, WooCommerce and Next.js sites, or brief your developer." },
      { q: "Do I have to sign a long contract?", a: "No. The quote lists what is included, and we do not require long-term commitments." },
      { q: "What are AEO and GEO?", a: "AEO (answer engine optimization) and GEO (generative engine optimization) are the work that helps AI tools such as Google AI Overviews and ChatGPT find, understand and mention your business. They build on SEO rather than replace it." },
      { q: "Can you guarantee that ChatGPT will recommend us?", a: "No. Nobody controls what AI tools say. We make your site clear, accurate and easy to quote, and we check regularly how AI tools describe you." },
      { q: "Can you guarantee first page rankings?", a: "No one can honestly guarantee rankings. We guarantee a clear plan and transparent reporting." },
    ],
    contactTitle: "Get a free SEO check",
    contactLead:
      "Email us your website and what you would like to improve. We will reply within one business day with the most important fixes. It is free and there is no obligation.",
    mailSubject: "Free SEO check (US)",
  },
  {
    path: "/en-ca",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    schemaType: "WebPage",
    metaTitle: "SEO Consultant for Canadian Small Businesses",
    metaDescription:
      "SEO consultant for Canadian small businesses: local SEO, technical fixes, content and AI search (AEO and GEO), with written quotes in CAD.",
    h1: "SEO Consultant for Canadian Small Businesses",
    tagline: "Personal SEO help for businesses across Canada, from the first audit to the monthly report.",
    intro:
      "We are a small SEO consultancy helping Canadian businesses get found on Google by the customers who need them. We look at your website, your market and the businesses that outrank you, then fix what matters most first. You speak directly with the people doing the work, and you receive a written quote in CAD before anything begins. We also prepare your pages for AI search, so Google AI Overviews and ChatGPT can understand and mention your business.",
    heroImage: "/img/homepage-hero.webp",
    ctaLabel: "Get a free SEO check",
    bullets: [
      "Direct contact with the people doing your SEO.",
      "A plan built for your website and your city.",
      "Local SEO, technical SEO and content from one small team.",
      "English pages, with French pages where your customers need them.",
      "Written quotes in CAD and no long contracts.",
    ],
    sections: [
      {
        h2: "What does an SEO consultant do?",
        body: [
          "An SEO consultant helps your website appear higher in Google's results for the searches that bring you customers. The work starts with an audit and keyword research and continues with the changes that make the biggest difference: technical fixes, better pages, local signals and content.",
          "Working with a consultant means one accountable contact who understands your business, instead of a large team you rarely speak to.",
        ],
      },
      {
        h2: "Do you help businesses show up in AI search?",
        body: [
          "Yes. More buyers now ask Google AI Overviews, ChatGPT and Perplexity before they visit a website. Answer engine optimization (AEO) and generative engine optimization (GEO) help those tools find your business, understand what you offer and mention or link to you in their answers. See our [AI SEO agency](/en-ca/ai-seo-agency) and our [GEO services](/en-ca/generative-engine-optimization-services).",
          "AI search builds on good SEO, so it is part of every plan rather than a separate product. The work covers:",
        ],
        bullets: [
          "Answer-first pages: each question your buyers ask gets a short, clear answer before the detail.",
          "Structured data (schema) so search engines and AI tools read your services and location correctly.",
          "FAQ sections built from the questions your customers really ask.",
          "The same business details on your website, Google Business Profile and directories.",
          "Checks that AI crawlers can reach your site, and regular checks of how AI tools describe your business.",
        ],
      },
      {
        h2: "Which SEO services do we offer in Canada?",
        body: ["What we can do for Canadian businesses:"],
        bullets: [
          "[Local SEO company](/en-ca/local-seo-company): Google Business Profile, city pages, citations and reviews.",
          "Technical SEO: indexing, site speed and structure, included in every plan.",
          "SEO content writing: service pages and guides written for Canadian customers.",
          "French pages for Quebec and other French speaking markets, based on French keyword research.",
          "AI search optimization (AEO and GEO): answer-first pages, schema and FAQs so Google AI Overviews and ChatGPT can quote you.",
          "Web design and development: WordPress and custom sites built to rank.",
        ],
      },
      {
        h2: "Why choose a consultant over a large agency?",
        body: ["For many small businesses a consultant is the better fit:"],
        bullets: [
          "You talk directly to the people who do the work.",
          "Your plan is based on your data and your city, not a standard package.",
          "Your budget goes to work on your site, not to overhead.",
          "Decisions and changes happen quickly.",
          "You own every account, page and report.",
        ],
      },
      {
        h2: "How does an SEO project start?",
        ordered: true,
        body: ["Every project follows these steps:"],
        bullets: [
          "A short video call about your business, customers and goals.",
          "A review of your website, Google Search Console data and local competitors.",
          "A prioritized plan and a written quote in CAD.",
          "Work on the highest impact changes first, with a monthly report.",
        ],
      },
      {
        h2: "Where in Canada do we work?",
        body: [
          "We work remotely with businesses in every province and territory and meet by video call. In many Canadian cities the local search results are held by small sites and directories, which makes good, honest SEO work especially effective.",
        ],
      },
      {
        h2: "How long until SEO shows results?",
        body: [
          "Profile and technical fixes can help within a few weeks. New pages and content usually take a few months to reach their position. We report progress every month.",
          "No one can honestly guarantee first place on Google. We offer a clear plan, steady work and honest reporting.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website and the cities you serve.",
      "We review your site and reply within one business day with the most important fixes.",
      "If you want our help, you get a written quote in CAD before any work starts.",
    ],
    faq: [
      { q: "What does an SEO consultant do?", a: "Plans and carries out the work that helps your website rank on Google: audits, keyword research, technical fixes, local SEO and content." },
      { q: "How much does an SEO consultant cost in Canada?", a: "It depends on your website and goals. You get a written quote in CAD after a short call." },
      { q: "Do you offer SEO in French?", a: "Yes. We plan French pages from French keyword research for Quebec and other French speaking markets." },
      { q: "Do you work with businesses across Canada?", a: "Yes. We work remotely with businesses in every province and territory." },
      { q: "Can you build or update our website?", a: "Yes. We build and fix WordPress and custom websites." },
      { q: "What are AEO and GEO?", a: "AEO (answer engine optimization) and GEO (generative engine optimization) are the work that helps AI tools such as Google AI Overviews and ChatGPT find, understand and mention your business. They build on SEO rather than replace it." },
      { q: "Can you guarantee that ChatGPT will recommend us?", a: "No. Nobody controls what AI tools say. We make your site clear, accurate and easy to quote, and we check regularly how AI tools describe you." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. We guarantee clear work and honest reporting." },
    ],
    contactTitle: "Get a free SEO check",
    contactLead:
      "Email us your website and the cities you serve. We will reply within one business day with the most important fixes. It is free and there is no obligation.",
    mailSubject: "Free SEO check (Canada)",
  },
  {
    "path": "/en-gb/about",
    "hreflang": "en-GB",
    "ogLocale": "en_GB",
    "country": "United Kingdom",
    "schemaType": "AboutPage",
    "metaTitle": "About Us: A Small SEO and Web Team for UK Businesses",
    "metaDescription": "Meet the small team behind our SEO and web development work for UK businesses: who we are, how we work and what we will never do.",
    "h1": "About us",
    "tagline": "A small SEO and web development team that works directly with its clients.",
    "intro": "We are a small team that helps businesses get found on Google and turn visitors into enquiries. We work remotely with clients across England, Scotland, Wales and Northern Ireland and in Sweden, and every client speaks directly with the people doing the work.",
    "heroImage": "/img/about-hero.webp",
    "ctaLabel": "Contact us",
    "teamTitle": "Who will you work with?",
    "team": [
      {
        "name": "Asad Amin",
        "href": "/en-gb/asad-amin",
        "role": "Founder, web design and content",
        "image": "/img/asad-amin.webp",
        "text": "Builds websites and writes content made for Google and for customers. Your main contact from the first call to launch."
      },
      {
        "name": "Aqsa",
        "href": "/en-gb/aqsa",
        "role": "Co-founder, SEO",
        "image": "/img/AQSA.webp",
        "text": "Leads SEO audits, technical SEO and site structure, so that websites are easy for Google to understand."
      }
    ],
    "sections": [
      {
        "h2": "Why did we start?",
        "body": [
          "Small businesses are often stuck between two options: large agencies that cost too much and cheap services that build websites nobody finds. We wanted to offer something in between: honest, hands-on SEO and web development from people you can talk to."
        ]
      },
      {
        "h2": "How do we work?",
        "bullets": [
          "Remotely, with meetings by video call.",
          "A written quote in GBP before any work starts.",
          "The same contact person from the first call to the monthly report.",
          "Plans prioritised by impact, explained in plain English.",
          "Replies within one working day."
        ],
        "body": [
          "Every client gets the same way of working:"
        ]
      },
      {
        "h2": "What do we never do?",
        "bullets": [
          "Promise first place on Google.",
          "Buy reviews or write fake ones.",
          "Lock you into long contracts before you have seen results.",
          "Keep your accounts, content or data from you."
        ],
        "body": [
          "Some things we will not do, whatever the client asks:"
        ]
      },
      {
        "h2": "Which platforms and languages do we work with?",
        "body": [
          "We build and optimise websites on WordPress, Shopify, WooCommerce and Next.js.",
          "We work in English and Swedish."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where are you based?",
        "a": "We are an international team that works remotely. All meetings take place by video call."
      },
      {
        "q": "Who will I talk to?",
        "a": "You talk directly with the people who do the work, not with a salesperson."
      },
      {
        "q": "How quickly do you reply?",
        "a": "Within one working day, usually with a suggested time for a short video call."
      }
    ],
    "contactTitle": "Talk to us",
    "contactLead": "Email us about your website and what you want to achieve. We will reply within one working day.",
    "mailSubject": "Hello (UK)"
  },
  {
    "path": "/en-gb/contact",
    "hreflang": "en-GB",
    "ogLocale": "en_GB",
    "country": "United Kingdom",
    "schemaType": "ContactPage",
    "metaTitle": "Contact Us: Free SEO Check for UK Businesses",
    "metaDescription": "Contact our SEO and web team by email. Send your website address and get a free SEO check within one working day, with no obligation.",
    "h1": "Contact us",
    "tagline": "Send us your website and we will reply within one working day.",
    "intro": "The quickest way to reach us is by email. Tell us your website address and what you would like to improve, and we will reply within one working day with a few concrete suggestions and, if you want, a time for a short video call.",
    "heroImage": "/img/services-hero.webp",
    "ctaLabel": "Email us",
    "sections": [
      {
        "h2": "What should you include in your message?",
        "bullets": [
          "Your website address.",
          "The services or areas you want to be found for.",
          "Any problem you have noticed, such as a drop in traffic.",
          "Your deadline, if you have one."
        ],
        "body": [
          "A few details help us give you a useful first answer:"
        ]
      },
      {
        "h2": "What happens after you contact us?",
        "ordered": true,
        "bullets": [
          "We reply within one working day with the most important fixes we see.",
          "If you want, we book a short video call.",
          "You get a written quote in GBP before any work starts."
        ],
        "body": [
          "The next steps are simple:"
        ]
      },
      {
        "h2": "Where else can you find us?",
        "body": [
          "You can also reach us on LinkedIn, linked at the bottom of every page."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the first check really free?",
        "a": "Yes. The first check and reply cost nothing and do not commit you to anything."
      },
      {
        "q": "Can we talk by phone?",
        "a": "We hold meetings by video call. Email us and we will suggest a time."
      }
    ],
    "contactTitle": "Email us",
    "contactLead": "Send your website address and a short description of what you need. We reply within one working day.",
    "mailSubject": "Free SEO check (UK)"
  },
  {
    "path": "/en-us/about",
    "hreflang": "en-US",
    "ogLocale": "en_US",
    "country": "United States",
    "schemaType": "AboutPage",
    "metaTitle": "About Us: A Small SEO and Web Team for US Businesses",
    "metaDescription": "Meet the small team behind our SEO and web development work for US businesses: who we are, how we work and what we will never do.",
    "h1": "About us",
    "tagline": "A small SEO and web development team that works directly with its clients.",
    "intro": "We are a small team that helps businesses get found on Google and turn visitors into inquiries. We work remotely with clients across the United States and in Sweden, and every client speaks directly with the people doing the work.",
    "heroImage": "/img/about-hero.webp",
    "ctaLabel": "Contact us",
    "teamTitle": "Who will you work with?",
    "team": [
      {
        "name": "Asad Amin",
        "href": "/en-us/asad-amin",
        "role": "Founder, web design and content",
        "image": "/img/asad-amin.webp",
        "text": "Builds websites and writes content made for Google and for customers. Your main contact from the first call to launch."
      },
      {
        "name": "Aqsa",
        "href": "/en-us/aqsa",
        "role": "Co-founder, SEO",
        "image": "/img/AQSA.webp",
        "text": "Leads SEO audits, technical SEO and site structure, so that websites are easy for Google to understand."
      }
    ],
    "sections": [
      {
        "h2": "Why did we start?",
        "body": [
          "Small businesses are often stuck between two options: large agencies that cost too much and cheap services that build websites nobody finds. We wanted to offer something in between: honest, hands-on SEO and web development from people you can talk to."
        ]
      },
      {
        "h2": "How do we work?",
        "bullets": [
          "Remotely, with meetings by video call.",
          "A written quote in USD before any work starts.",
          "The same contact person from the first call to the monthly report.",
          "Plans prioritized by impact, explained in plain English.",
          "Replies within one business day."
        ],
        "body": [
          "Every client gets the same way of working:"
        ]
      },
      {
        "h2": "What do we never do?",
        "bullets": [
          "Promise first place on Google.",
          "Buy reviews or write fake ones.",
          "Lock you into long contracts before you have seen results.",
          "Keep your accounts, content or data from you."
        ],
        "body": [
          "Some things we will not do, whatever the client asks:"
        ]
      },
      {
        "h2": "Which platforms and languages do we work with?",
        "body": [
          "We build and optimize websites on WordPress, Shopify, WooCommerce and Next.js.",
          "We work in English and Swedish."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where are you based?",
        "a": "We are an international team that works remotely. All meetings take place by video call."
      },
      {
        "q": "Who will I talk to?",
        "a": "You talk directly with the people who do the work, not with a salesperson."
      },
      {
        "q": "How quickly do you reply?",
        "a": "Within one business day, usually with a suggested time for a short video call."
      }
    ],
    "contactTitle": "Talk to us",
    "contactLead": "Email us about your website and what you want to achieve. We will reply within one business day.",
    "mailSubject": "Hello (US)"
  },
  {
    "path": "/en-us/contact",
    "hreflang": "en-US",
    "ogLocale": "en_US",
    "country": "United States",
    "schemaType": "ContactPage",
    "metaTitle": "Contact Us: Free SEO Check for US Businesses",
    "metaDescription": "Contact our SEO and web team by email. Send your website address and get a free SEO check within one business day, with no obligation.",
    "h1": "Contact us",
    "tagline": "Send us your website and we will reply within one business day.",
    "intro": "The quickest way to reach us is by email. Tell us your website address and what you would like to improve, and we will reply within one business day with a few concrete suggestions and, if you want, a time for a short video call.",
    "heroImage": "/img/services-hero.webp",
    "ctaLabel": "Email us",
    "sections": [
      {
        "h2": "What should you include in your message?",
        "bullets": [
          "Your website address.",
          "The services or areas you want to be found for.",
          "Any problem you have noticed, such as a drop in traffic.",
          "Your deadline, if you have one."
        ],
        "body": [
          "A few details help us give you a useful first answer:"
        ]
      },
      {
        "h2": "What happens after you contact us?",
        "ordered": true,
        "bullets": [
          "We reply within one business day with the most important fixes we see.",
          "If you want, we book a short video call.",
          "You get a written quote in USD before any work starts."
        ],
        "body": [
          "The next steps are simple:"
        ]
      },
      {
        "h2": "Where else can you find us?",
        "body": [
          "You can also reach us on LinkedIn, linked at the bottom of every page."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the first check really free?",
        "a": "Yes. The first check and reply cost nothing and do not commit you to anything."
      },
      {
        "q": "Can we talk by phone?",
        "a": "We hold meetings by video call. Email us and we will suggest a time."
      }
    ],
    "contactTitle": "Email us",
    "contactLead": "Send your website address and a short description of what you need. We reply within one business day.",
    "mailSubject": "Free SEO check (US)"
  },
  {
    "path": "/en-ca/about",
    "hreflang": "en-CA",
    "ogLocale": "en_CA",
    "country": "Canada",
    "schemaType": "AboutPage",
    "metaTitle": "About Us: SEO and Web Team for Canadian Businesses",
    "metaDescription": "Meet the small team behind our SEO and web development work for Canadian businesses: who we are, how we work and what we will never do.",
    "h1": "About us",
    "tagline": "A small SEO and web development team that works directly with its clients.",
    "intro": "We are a small team that helps businesses get found on Google and turn visitors into enquiries. We work remotely with clients in every Canadian province and territory and in Sweden, and every client speaks directly with the people doing the work.",
    "heroImage": "/img/about-hero.webp",
    "ctaLabel": "Contact us",
    "teamTitle": "Who will you work with?",
    "team": [
      {
        "name": "Asad Amin",
        "href": "/en-ca/asad-amin",
        "role": "Founder, web design and content",
        "image": "/img/asad-amin.webp",
        "text": "Builds websites and writes content made for Google and for customers. Your main contact from the first call to launch."
      },
      {
        "name": "Aqsa",
        "href": "/en-ca/aqsa",
        "role": "Co-founder, SEO",
        "image": "/img/AQSA.webp",
        "text": "Leads SEO audits, technical SEO and site structure, so that websites are easy for Google to understand."
      }
    ],
    "sections": [
      {
        "h2": "Why did we start?",
        "body": [
          "Small businesses are often stuck between two options: large agencies that cost too much and cheap services that build websites nobody finds. We wanted to offer something in between: honest, hands-on SEO and web development from people you can talk to."
        ]
      },
      {
        "h2": "How do we work?",
        "bullets": [
          "Remotely, with meetings by video call.",
          "A written quote in CAD before any work starts.",
          "The same contact person from the first call to the monthly report.",
          "Plans prioritized by impact, explained in plain English.",
          "Replies within one business day."
        ],
        "body": [
          "Every client gets the same way of working:"
        ]
      },
      {
        "h2": "What do we never do?",
        "bullets": [
          "Promise first place on Google.",
          "Buy reviews or write fake ones.",
          "Lock you into long contracts before you have seen results.",
          "Keep your accounts, content or data from you."
        ],
        "body": [
          "Some things we will not do, whatever the client asks:"
        ]
      },
      {
        "h2": "Which platforms and languages do we work with?",
        "body": [
          "We build and optimize websites on WordPress, Shopify, WooCommerce and Next.js.",
          "We work in English and Swedish. For Canadian clients we plan French pages from French keyword research."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where are you based?",
        "a": "We are an international team that works remotely. All meetings take place by video call."
      },
      {
        "q": "Who will I talk to?",
        "a": "You talk directly with the people who do the work, not with a salesperson."
      },
      {
        "q": "How quickly do you reply?",
        "a": "Within one business day, usually with a suggested time for a short video call."
      }
    ],
    "contactTitle": "Talk to us",
    "contactLead": "Email us about your website and what you want to achieve. We will reply within one business day.",
    "mailSubject": "Hello (Canada)"
  },
  {
    "path": "/en-ca/contact",
    "hreflang": "en-CA",
    "ogLocale": "en_CA",
    "country": "Canada",
    "schemaType": "ContactPage",
    "metaTitle": "Contact Us: Free SEO Check for Canadian Businesses",
    "metaDescription": "Contact our SEO and web team from anywhere in Canada. Email your website address and get a free SEO check within one business day, in CAD.",
    "h1": "Contact us",
    "tagline": "Send us your website and we will reply within one business day.",
    "intro": "The quickest way to reach us is by email. Tell us your website address and what you would like to improve, and we will reply within one business day with a few concrete suggestions and, if you want, a time for a short video call.",
    "heroImage": "/img/services-hero.webp",
    "ctaLabel": "Email us",
    "sections": [
      {
        "h2": "What should you include in your message?",
        "bullets": [
          "Your website address.",
          "The services or areas you want to be found for.",
          "Any problem you have noticed, such as a drop in traffic.",
          "Your deadline, if you have one."
        ],
        "body": [
          "A few details help us give you a useful first answer:"
        ]
      },
      {
        "h2": "What happens after you contact us?",
        "ordered": true,
        "bullets": [
          "We reply within one business day with the most important fixes we see.",
          "If you want, we book a short video call.",
          "You get a written quote in CAD before any work starts."
        ],
        "body": [
          "The next steps are simple:"
        ]
      },
      {
        "h2": "Where else can you find us?",
        "body": [
          "You can also reach us on LinkedIn, linked at the bottom of every page."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the first check really free?",
        "a": "Yes. The first check and reply cost nothing and do not commit you to anything."
      },
      {
        "q": "Can we talk by phone?",
        "a": "We hold meetings by video call. Email us and we will suggest a time."
      }
    ],
    "contactTitle": "Email us",
    "contactLead": "Send your website address and a short description of what you need. We reply within one business day.",
    "mailSubject": "Free SEO check (Canada)"
  },
  // ---------- Canada service pages (batch 4) ----------
  {
    path: "/en-ca/technical-seo-agency",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    serviceType: "Technical SEO",
    metaTitle: "Technical SEO Agency for Canadian Websites",
    metaDescription:
      "Technical SEO agency for Canadian businesses: audits, indexing fixes, site speed, schema and bilingual site setup, with a prioritized plan and quotes in CAD.",
    h1: "Technical SEO Agency for Canadian Websites",
    tagline: "We fix the technical problems that keep your pages out of Google, starting with the ones that cost you the most traffic.",
    intro:
      "A technical SEO agency makes sure Google can crawl, index and understand every important page on your website. We audit your site, rank each issue by its impact, and then fix it ourselves or give your developer clear instructions. For Canadian sites we also check the setup of English and French versions, so the right page shows to the right searcher.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free technical SEO check",
    bullets: [
      "A full technical SEO audit with every issue prioritized by impact.",
      "Fixes for indexing, redirects, duplicate pages and broken links.",
      "Site speed and Core Web Vitals on mobile.",
      "Hreflang and URL setup for English and French versions.",
      "Work done on WordPress, Shopify and custom sites, or tickets for your developer.",
    ],
    sections: [
      {
        h2: "What does a technical SEO agency do?",
        body: [
          "A technical SEO agency works on the foundation of your website: whether search engines can reach your pages, read them correctly and store them in their index. Good content cannot rank if Google cannot crawl it, or if several versions of the same page compete with each other.",
          "The work covers indexing, site structure, page speed, structured data, redirects and anything else that affects how search engines handle your site as a whole.",
        ],
      },
      {
        h2: "Which technical problems do we find most often on Canadian sites?",
        body: ["These issues come up again and again on small and mid-size Canadian business websites:"],
        table: {
          head: ["Problem", "Effect", "Fix"],
          rows: [
            ["English and French pages not linked", "Google shows the wrong language or treats pages as duplicates", "Correct hreflang tags and a clear URL structure such as /fr/"],
            ["Pages excluded from the index", "Important service or city pages never rank", "Remove blocks, improve internal links, fix canonicals"],
            ["Slow mobile pages", "Weak Core Web Vitals and lost visitors", "Image compression, caching, fewer scripts and plugins"],
            ["Old URLs without redirects", "Lost rankings after a redesign", "One 301 redirect per old URL"],
            ["Missing schema", "No rich results, weaker local signals", "LocalBusiness, Service and FAQ structured data"],
          ],
        },
      },
      {
        h2: "What is included in our technical SEO audit?",
        body: ["Each audit covers the same areas, so nothing is missed:"],
        bullets: [
          "Indexing: Google Search Console reports, robots.txt, XML sitemaps and noindex tags.",
          "Crawl health: status codes, redirect chains and broken internal links.",
          "Duplicate content: canonical tags, URL parameters and www or https versions.",
          "Speed and Core Web Vitals, measured on mobile.",
          "Structured data: errors and missed opportunities.",
          "Language setup: hreflang, language switchers and translated URLs.",
          "Site architecture: click depth, orphan pages and internal links.",
        ],
        after: ["You receive a prioritized list in plain language: what to fix, why it matters and who should do it."],
      },
      {
        h2: "How do you set up a bilingual site for SEO?",
        body: [
          "Each language should have its own URL, such as example.ca/ for English and example.ca/fr/ for French, never the same URL that switches language by script. Every page then lists its other language version with hreflang tags, and both versions link to each other.",
          "The French pages should be written from French keyword research, because French Canadian searchers often use different terms from a direct translation. We set up the structure and can plan the French content with you.",
        ],
      },
      {
        h2: "How does our technical SEO process work?",
        ordered: true,
        body: ["Every project follows the same order:"],
        bullets: [
          "Read access to Google Search Console and Google Analytics 4.",
          "A full crawl and a manual review of your templates and key pages.",
          "A prioritized plan agreed with you before work starts.",
          "Fixes made by us or detailed tickets for your developer.",
          "Checks in Search Console after each change, and a short monthly report.",
        ],
      },
      {
        h2: "How long until technical fixes show results?",
        body: [
          "Some fixes work within days, such as removing an accidental block on important pages. Most changes take a few weeks, because Google has to recrawl the affected pages first. Larger sites take longer.",
          "Technical SEO removes what holds your site back. It works best alongside strong pages and local signals, which our [local SEO company service](/en-ca/local-seo-company) covers.",
        ],
      },
      {
        h2: "How much does a technical SEO agency cost in Canada?",
        body: [
          "The cost depends on the size of your website, the platform and how many fixes we carry out ourselves. Most clients start with a one-time audit and decide afterwards about ongoing work.",
          "You get a written quote in CAD after a short video call. You only pay for work you approve, and there is no long contract.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Send us your website address and what worries you, such as a traffic drop.",
      "We run a free first check and email you the main issues within one business day.",
      "If you want the full audit or fixes, you get a written quote in CAD first.",
    ],
    faq: [
      { q: "What does a technical SEO agency do?", a: "It fixes the parts of a website that affect how search engines crawl, index and understand it, such as indexing, speed, redirects, duplicate pages and structured data." },
      { q: "Do you handle English and French sites?", a: "Yes. We set up hreflang and URL structures for bilingual sites and can plan French pages from French keyword research." },
      { q: "Can you make the fixes yourselves?", a: "Yes, on WordPress, Shopify, WooCommerce and Next.js sites. For other systems we write clear tickets for your developer." },
      { q: "What access do you need?", a: "Only your website address for the first check. For a full audit, read access to Google Search Console and Google Analytics 4." },
      { q: "How long does an audit take?", a: "It depends on the size of the site. The free first check arrives within one business day, and the quote includes a timeline for the full audit." },
      { q: "Do you work with businesses across Canada?", a: "Yes. We work remotely with businesses in every province and territory." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. Technical SEO removes obstacles, and it works best together with good content and links." },
    ],
    contactTitle: "Get a free technical SEO check",
    contactLead:
      "Email us your website address and what you want to fix. We will reply within one business day with the most important technical issues. It is free and there is no obligation.",
    mailSubject: "Free technical SEO check (Canada)",
  },
  {
    path: "/en-ca/seo-content-writing-services",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    serviceType: "SEO content writing",
    metaTitle: "SEO Content Writing Services for Canadian Businesses",
    metaDescription:
      "SEO content writing services for Canadian businesses: service, city and blog pages written in Canadian English, based on keyword research and ready to publish.",
    h1: "SEO Content Writing Services for Canadian Businesses",
    tagline: "Web pages that answer what Canadian customers search for, written by people and ready to publish.",
    intro:
      "Our SEO content writing services give Canadian businesses pages that rank on Google and turn visitors into calls and enquiries. We research the searches your customers make, study the pages that rank today and write content that answers first and explains after, in Canadian English. French pages can be planned from French keyword research for Quebec and other French speaking markets.",
    heroImage: "/img/content-writing-workspace.webp",
    ctaLabel: "Get a free content review",
    bullets: [
      "Service pages that explain what you do and why customers should choose you.",
      "City and neighbourhood pages with real local detail.",
      "Blog posts and guides that answer your customers' questions.",
      "Keyword research and a brief behind every piece.",
      "Canadian English spelling, with French pages where you need them.",
    ],
    sections: [
      {
        h2: "What are SEO content writing services?",
        body: [
          "SEO content writing is the research, writing and optimization of web pages so that they match what people search for and answer it better than the pages that rank now. It combines clear, persuasive writing with a structure that helps Google understand the page.",
          "It is not about repeating a keyword. It is about covering the topic properly, using the words your customers use and guiding readers to the next step, such as booking a call.",
        ],
      },
      {
        h2: "Which content do Canadian service businesses need most?",
        body: ["For most service businesses, these pages bring in the most enquiries:"],
        table: {
          head: ["Content", "Purpose", "Typical length"],
          rows: [
            ["Service pages", "Rank for what you sell and convert visitors", "900 to 1,500 words"],
            ["City pages", "Rank in each city you really serve", "700 to 1,200 words"],
            ["Blog posts", "Answer questions and lead to your services", "1,000 to 2,000 words"],
            ["Page rewrites", "Lift pages stuck on page two", "Depends on the page"],
          ],
        },
        after: ["Length follows the topic and the pages that already rank, never a fixed word count."],
      },
      {
        h2: "How do we write content that ranks in Canada?",
        ordered: true,
        body: ["Each piece follows the same steps:"],
        bullets: [
          "Keyword research in Canada's own search data, not US or UK numbers.",
          "A review of the Canadian results to understand what searchers expect.",
          "A brief with headings, questions to answer and internal links.",
          "Writing in Canadian English, answer first, with details from your business.",
          "Titles, meta descriptions, headings and schema suggestions.",
          "An edit for accuracy and readability before you see it.",
        ],
      },
      {
        h2: "Why does Canadian spelling and local detail matter?",
        body: [
          "Canadian readers notice when a page is written for another country, with US spelling, US prices or references to places they do not know. Pages that use Canadian spelling, CAD prices, Canadian rules and real local detail feel more trustworthy and convert better.",
          "Local detail also helps city pages rank. A page for a service in Calgary should talk about the areas you cover there and the work you do there, not just swap the city name.",
        ],
      },
      {
        h2: "Do you write French content for Quebec?",
        body: [
          "Yes, where your customers search in French. We plan French pages from French keyword research, because French Canadian searchers often use terms that a direct translation misses, and we connect the English and French versions so Google shows the right one.",
        ],
      },
      {
        h2: "Is the content written by AI?",
        body: [
          "No. We use tools for research, such as collecting questions and checking topic coverage, but people write and edit every piece. Generic AI text rarely ranks or converts, and it misses the details only your business has.",
          "If your site also has crawling or speed issues, our [technical SEO agency service](/en-ca/technical-seo-agency) fixes those first, so the new content can rank.",
        ],
      },
      {
        h2: "How much do SEO content writing services cost in Canada?",
        body: [
          "The price depends on the type and length of content, the research required and the number of pieces. You get a written quote in CAD before any writing starts, and each piece includes one round of changes.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Tell us which pages or topics you need and send your website address.",
      "We review your content and email you the biggest opportunities within one business day.",
      "You approve a written quote in CAD, and we start with the keyword research.",
    ],
    faq: [
      { q: "What is SEO content writing?", a: "Writing web pages so they match what people search for on Google, answer it clearly and are structured so search engines understand them." },
      { q: "Do you write in Canadian English?", a: "Yes. We use Canadian spelling such as neighbourhood and colour, and write for Canadian readers." },
      { q: "Can you write French pages?", a: "Yes. We plan French pages from French keyword research for Quebec and other French speaking markets." },
      { q: "Do you do the keyword research?", a: "Yes. Every piece starts with research in Canadian search data and a brief." },
      { q: "Can you publish the pages for us?", a: "Yes. We publish to WordPress and most other systems, including meta data and internal links." },
      { q: "How many changes are included?", a: "One round of changes per piece. More can be agreed in the quote." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. We deliver researched content built to compete with the pages that rank today." },
    ],
    contactTitle: "Get a free content review",
    contactLead:
      "Email us your website and the pages or topics you have in mind. We will reply within one business day with the content changes that would help most. It is free and there is no obligation.",
    mailSubject: "Free content review (Canada)",
  },
  {
    path: "/en-ca/saas-seo-consultant",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    serviceType: "SaaS SEO",
    metaTitle: "SaaS SEO Consultant for Canadian Software Companies",
    metaDescription:
      "SaaS SEO consultant for Canadian software companies: keyword strategy, comparison and feature pages, technical fixes and reporting on trials and demos.",
    h1: "SaaS SEO Consultant for Canadian Software Companies",
    tagline: "Hands-on SEO for Canadian SaaS teams that want more trials and demos from organic search.",
    intro:
      "A SaaS SEO consultant helps software companies grow sign-ups, trials and demo requests from Google. We work with Canadian SaaS teams on the keyword strategy, the pages buyers look for at each stage, technical fixes and reporting tied to pipeline. You work directly with the people doing the work, and the plan is built for your product, your buyers and the markets you sell to.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Book a free SaaS SEO call",
    bullets: [
      "A keyword strategy for each stage of your buyer journey.",
      "Alternatives, comparison, feature and integration pages first.",
      "Technical SEO for marketing sites, docs and app subdomains.",
      "Plans for selling in Canada, the US or both, including French where needed.",
      "Monthly reporting on organic trials, demos and rankings.",
    ],
    sections: [
      {
        h2: "What does a SaaS SEO consultant do?",
        body: [
          "A SaaS SEO consultant plans and carries out the SEO work that grows a software company's organic pipeline. That includes keyword research, deciding which pages to build, writing or briefing content, fixing technical problems and measuring results in sign-ups and demos.",
          "A consultant works closely with your team, often in your own Slack and planning meetings, and is directly accountable for the work.",
        ],
      },
      {
        h2: "How should a Canadian SaaS company plan its SEO?",
        body: [
          "Many Canadian software companies sell mostly to the United States, some sell mainly at home, and some sell in both markets. That choice decides which search data to use, which spelling to write in and whether you need separate pages for each country.",
          "If most buyers are in the US, we research US search data and write in US English. If you sell across Canada, Canadian search data, CAD pricing and French pages for Quebec may matter. We decide this with you before any page is planned.",
        ],
      },
      {
        h2: "Which pages bring in trials and demos first?",
        body: ["We start with the pages closest to a buying decision:"],
        table: {
          head: ["Priority", "Page type", "Why"],
          rows: [
            ["1", "Alternatives and versus pages", "Searchers are ready to switch tools"],
            ["2", "Feature and integration pages", "Buyers search for the capability they need"],
            ["3", "Use case and industry pages", "Shows fit for a specific team or sector"],
            ["4", "Guides and templates", "Builds awareness and earns links over time"],
          ],
        },
      },
      {
        h2: "How do we work with your team?",
        ordered: true,
        body: ["A typical engagement looks like this:"],
        bullets: [
          "A kickoff call about your product, customers, competitors and target markets.",
          "Keyword and competitor research, delivered as a page plan ordered by value.",
          "A technical review of your marketing site, docs and subdomains.",
          "Page production: we write pages or brief and review your writers.",
          "Regular check-ins and a monthly report on trials, demos and rankings.",
        ],
      },
      {
        h2: "Why are comparison pages so valuable for SaaS?",
        body: [
          "Someone searching for an alternative to a known tool is usually unhappy with it and ready to try something else. A fair page that explains how your product differs, who it suits and how easy it is to switch can turn that search into a trial.",
          "We keep comparison pages accurate and up to date, because buyers check claims and Canada's Competition Act prohibits misleading advertising.",
        ],
      },
      {
        h2: "How long does SaaS SEO take?",
        body: [
          "Technical fixes and improvements to existing pages can help within weeks. New comparison and feature pages often start bringing in trials within a few months, while guides take longer.",
          "No one can honestly promise specific rankings. We promise a clear plan, steady work and honest reporting.",
        ],
      },
      {
        h2: "How much does a SaaS SEO consultant cost in Canada?",
        body: [
          "It depends on how much of the work we do versus your team, how many pages are planned and how competitive your category is. You get a written quote in CAD after a short call, with clear deliverables and no long contract.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Book a short video call about your product, customers and markets.",
      "We review your site and competitors and email you the top opportunities within one business day.",
      "You approve a written quote in CAD, and we start with the keyword strategy.",
    ],
    faq: [
      { q: "What does a SaaS SEO consultant do?", a: "Plans and carries out SEO for software companies: keyword strategy, page planning, content, technical fixes and reporting tied to trials and demos." },
      { q: "We sell mostly to the US. Can you help?", a: "Yes. We base the plan on where your buyers are, so a Canadian company selling to the US gets US search research and US English pages." },
      { q: "Do you write the content?", a: "Yes. We write pages ourselves or brief and review your writers." },
      { q: "Do you handle French pages?", a: "Yes, where your buyers search in French. We plan them from French keyword research." },
      { q: "How quickly will we see results?", a: "Technical fixes and page improvements can help within weeks. New pages usually take a few months to rank." },
      { q: "Do you work with early stage startups?", a: "Yes, once you know who your customers are. Before that, keyword research is less reliable." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. We commit to a clear plan, consistent work and transparent reporting." },
    ],
    contactTitle: "Book a free SaaS SEO call",
    contactLead:
      "Email us your website and the competitors you want to beat. We will reply within one business day with the top opportunities we see and a time for a short call. It is free and there is no obligation.",
    mailSubject: "Free SaaS SEO call (Canada)",
  },
  {
    "path": "/en-gb/services",
    "hreflang": "en-GB",
    "ogLocale": "en_GB",
    "country": "United Kingdom",
    "schemaType": "CollectionPage",
    "metaTitle": "SEO and Web Services for UK Businesses",
    "metaDescription": "All our SEO and web services for UK businesses in one place: what each service covers, who it suits and how to get a free first check.",
    "h1": "SEO and web services for UK businesses",
    "tagline": "Everything we do, in one place, with a link to each service.",
    "intro": "We help UK businesses get found on Google and turn visitors into enquiries. Every service is delivered by the same small team, and you get a written quote in GBP before any work starts. Pick the service that fits, or send us your website and we will tell you where to start.",
    "heroImage": "/img/services-hero.webp",
    "ctaLabel": "Get a free SEO check",
    "sections": [
      {
        "h2": "Which SEO services do we offer?",
        "body": [
          "Each service has its own page with what is included, how it works and answers to common questions:"
        ],
        "bullets": [
          "[SEO services for small business](/en-gb/seo-services-for-small-business): keyword research, service pages, local SEO and monthly reporting for small UK firms.",
          "[Local SEO services](/en-gb/local-seo-services): Google Business Profile, location pages, citations and reviews for UK service businesses.",
          "[Technical SEO services](/en-gb/technical-seo-services): indexing, site speed, schema and safe migrations.",
          "[SEO audit services](/en-gb/seo-audit-services): a full review of your site with a prioritised action plan.",
          "[SEO content writing services](/en-gb/seo-content-writing-services): Service pages, blog posts and guides written in UK English.",
          "[SaaS SEO agency](/en-gb/saas-seo-agency): Keyword strategy, comparison and feature pages for software companies."
        ]
      },
      {
        "h2": "Which services are included in every plan?",
        "body": [
          "Some work is part of every project, whichever service you start with:"
        ],
        "bullets": [
          "An SEO audit of your site and the competitors that rank above you.",
          "Technical checks: indexing, site speed and structure.",
          "Keyword research in your country's own search data.",
          "[AI search optimisation (AEO and GEO)](/en-gb/ai-seo-agency): answer-first content, schema and FAQs for Google AI Overviews and ChatGPT.",
          "A monthly report in plain language."
        ]
      },
      {
        "h2": "Do you also build websites?",
        "body": [
          "Yes. We build and improve WordPress and custom websites, including online stores, so SEO changes can be made straight away instead of waiting for another supplier.",
          "See our [small business website design](/en-gb/small-business-website-design) page for platforms, the process and what a new site includes."
        ]
      },
      {"h2": "Where can you read more before you decide?", "body": ["These pages answer the questions we hear most before a project starts:"], "bullets": ["[Pricing](/en-gb/pricing): monthly SEO plans by project size, with the SEO audit included.", "[SEO checklist](/en-gb/guides/seo-checklist): the checks we run on every small business site.", "[Guide on how to create a business website](/en-gb/guides/how-to-create-a-business-website): the steps from first plan to launch.", "[SEO glossary](/en-gb/seo-glossary): the terms in SEO reports, in plain English.", "[Our work](/en-gb/our-work) and [about us](/en-gb/about): real projects and the team behind them."]},
      {
        "h2": "Where should you start?",
        "body": [
          "If you are not sure which service you need, start with a free check. Send us your website address and what you want to improve, and we will reply within one working day with the changes that would make the biggest difference."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which service should I choose?",
        "a": "It depends on your goals. Send us your website and we will suggest where to start."
      },
      {
        "q": "Can I combine services?",
        "a": "Yes. Many clients combine local or technical SEO with content writing."
      },
      {
        "q": "Do you require long contracts?",
        "a": "No. The quote sets out what is included, and we do not require long-term commitments."
      }
    ],
    "contactTitle": "Get a free SEO check",
    "contactLead": "Email us your website address and what you would like to improve. We will reply within one working day. It is free and there is no obligation.",
    "mailSubject": "Free SEO check (UK)"
  },
  {
    "path": "/en-gb/privacy-policy",
    "hreflang": "en-GB",
    "ogLocale": "en_GB",
    "country": "United Kingdom",
    "schemaType": "WebPage",
    "metaTitle": "Privacy Policy: How We Handle Your Data (UK)",
    "metaDescription": "How we handle personal information you send us by email, how long we keep it, which cookies we use and your rights under UK GDPR.",
    "h1": "Privacy policy",
    "tagline": "How we handle the information you send us.",
    "intro": "This policy explains what personal information we receive through this website, how we use it and what rights you have. It was last updated on 25 December 2026.",
    "heroImage": "/img/about-hero.webp",
    "ctaLabel": "Contact us",
    "sections": [
      {
        "h2": "Who is responsible for your personal information?",
        "body": [
          "The small team behind this website is responsible for the personal information described here. You can contact us at the email address shown at the bottom of every page."
        ]
      },
      {
        "h2": "What information do we collect?",
        "body": [
          "When you email us, we receive the information you choose to send, such as your name, email address, company, website and the content of your message. The English pages of this site have no contact form and do not ask for any other information."
        ]
      },
      {
        "h2": "Why do we use your information?",
        "body": [
          "We use it only to reply to your enquiry and, if you ask, to send you a quote or carry out work for you. The legal basis is our legitimate interest in answering enquiries and, where you become a client, the performance of our contract with you."
        ]
      },
      {
        "h2": "How long do we keep your information?",
        "body": [
          "Enquiries that do not lead to a project are deleted no later than 12 months after our last contact. Client records are kept for as long as the law requires for accounting."
        ]
      },
      {
        "h2": "Who can see your information?",
        "body": [
          "Your emails are stored with our email provider. We do not sell or rent personal information to anyone."
        ]
      },
      {
        "h2": "Do we use cookies or analytics?",
        "body": [
          "At the moment the English pages of this site do not set analytics or advertising cookies. If we add analytics later, it will only run after you accept it in a cookie banner, and this page will be updated."
        ]
      },
      {
        "h2": "What are your rights?",
        "body": [
          "Under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, you can ask to see the personal information we hold about you, correct it, or have it deleted. Email us and we will reply within one month. You can also complain to the Information Commissioner's Office (ICO)."
        ]
      }
    ],
    "contactTitle": "Questions about your information?",
    "contactLead": "Email us and we will reply within one working day.",
    "mailSubject": "Privacy question"
  },
  {
    "path": "/en-us/services",
    "hreflang": "en-US",
    "ogLocale": "en_US",
    "country": "United States",
    "schemaType": "CollectionPage",
    "metaTitle": "SEO and Web Services for US Businesses",
    "metaDescription": "All our SEO and web services for US businesses in one place: what each service covers, who it suits and how to get a free first check.",
    "h1": "SEO and web services for US businesses",
    "tagline": "Everything we do, in one place, with a link to each service.",
    "intro": "We help US businesses get found on Google and turn visitors into inquiries. Every service is delivered by the same small team, and you get a written quote in USD before any work starts. Pick the service that fits, or send us your website and we will tell you where to start.",
    "heroImage": "/img/services-hero.webp",
    "ctaLabel": "Get a free SEO check",
    "sections": [
      {
        "h2": "Which SEO services do we offer?",
        "body": [
          "Each service has its own page with what is included, how it works and answers to common questions:"
        ],
        "bullets": [
          "[SEO services for small business](/en-us/seo-services-for-small-business): keyword research, service pages, local SEO and monthly reporting for small US companies.",
          "[Technical SEO services](/en-us/technical-seo-services): Crawling, indexing, site speed, schema and site structure.",
          "[SEO audit services](/en-us/seo-audit-services): a full review of your site with a prioritized action plan.",
          "[SEO content writing services](/en-us/seo-content-writing-services): Service pages, landing pages and articles written and edited by people.",
          "[SaaS SEO consultant](/en-us/saas-seo-consultant): Keyword strategy and comparison, feature and use case pages for software."
        ]
      },
      {
        "h2": "Which services are included in every plan?",
        "body": [
          "Some work is part of every project, whichever service you start with:"
        ],
        "bullets": [
          "An SEO audit of your site and the competitors that rank above you.",
          "Technical checks: indexing, site speed and structure.",
          "Keyword research in your country's own search data.",
          "[AI search optimization (AEO and GEO)](/en-us/ai-seo-services): answer-first content, schema and FAQs for Google AI Overviews and ChatGPT.",
          "A monthly report in plain language."
        ]
      },
      {
        "h2": "Do you also build websites?",
        "body": [
          "Yes. We build and improve WordPress and custom websites, including online stores, so SEO changes can be made straight away instead of waiting for another supplier.",
          "See our [small business web design services](/en-us/small-business-web-design-services) page for platforms, the process and what a new site includes."
        ]
      },
      {"h2": "Where can you read more before you decide?", "body": ["These pages answer the questions we hear most before a project starts:"], "bullets": ["[Pricing](/en-us/pricing): monthly SEO plans by project size, with the SEO audit included.", "[SEO checklist](/en-us/guides/seo-checklist): the checks we run on every small business site.", "[Guide on how to build a website for a small business](/en-us/guides/how-to-build-a-website-for-a-small-business): the steps from first plan to launch.", "[SEO glossary](/en-us/seo-glossary): the terms in SEO reports, in plain English.", "[Our work](/en-us/our-work) and [about us](/en-us/about): real projects and the team behind them."]},
      {
        "h2": "Where should you start?",
        "body": [
          "If you are not sure which service you need, start with a free check. Send us your website address and what you want to improve, and we will reply within one business day with the changes that would make the biggest difference."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which service should I choose?",
        "a": "It depends on your goals. Send us your website and we will suggest where to start."
      },
      {
        "q": "Can I combine services?",
        "a": "Yes. Many clients combine local or technical SEO with content writing."
      },
      {
        "q": "Do you require long contracts?",
        "a": "No. The quote sets out what is included, and we do not require long-term commitments."
      }
    ],
    "contactTitle": "Get a free SEO check",
    "contactLead": "Email us your website address and what you would like to improve. We will reply within one business day. It is free and there is no obligation.",
    "mailSubject": "Free SEO check (US)"
  },
  {
    "path": "/en-us/privacy-policy",
    "hreflang": "en-US",
    "ogLocale": "en_US",
    "country": "United States",
    "schemaType": "WebPage",
    "metaTitle": "Privacy Policy: How We Handle Your Data (US)",
    "metaDescription": "How we handle personal information you send us by email, how long we keep it, which cookies we use and your rights.",
    "h1": "Privacy policy",
    "tagline": "How we handle the information you send us.",
    "intro": "This policy explains what personal information we receive through this website, how we use it and what rights you have. It was last updated on December 25, 2026.",
    "heroImage": "/img/about-hero.webp",
    "ctaLabel": "Contact us",
    "sections": [
      {
        "h2": "Who is responsible for your personal information?",
        "body": [
          "The small team behind this website is responsible for the personal information described here. You can contact us at the email address shown at the bottom of every page."
        ]
      },
      {
        "h2": "What information do we collect?",
        "body": [
          "When you email us, we receive the information you choose to send, such as your name, email address, company, website and the content of your message. The English pages of this site have no contact form and do not ask for any other information."
        ]
      },
      {
        "h2": "Why do we use your information?",
        "body": [
          "We use it only to reply to your inquiry and, if you ask, to send you a quote or carry out work for you."
        ]
      },
      {
        "h2": "How long do we keep your information?",
        "body": [
          "Inquiries that do not lead to a project are deleted no later than 12 months after our last contact. Client records are kept for as long as the law requires for accounting."
        ]
      },
      {
        "h2": "Who can see your information?",
        "body": [
          "Your emails are stored with our email provider. We do not sell or rent personal information to anyone."
        ]
      },
      {
        "h2": "Do we use cookies or analytics?",
        "body": [
          "At the moment the English pages of this site do not set analytics or advertising cookies. If we add analytics later, it will only run after you accept it in a cookie banner, and this page will be updated."
        ]
      },
      {
        "h2": "What are your rights?",
        "body": [
          "Under applicable US privacy laws, including state laws such as those in California where they apply, you can ask to see the personal information we hold about you, correct it, or have it deleted. Email us and we will reply within one month. You can also complain to your state's attorney general or consumer protection office."
        ]
      }
    ],
    "contactTitle": "Questions about your information?",
    "contactLead": "Email us and we will reply within one business day.",
    "mailSubject": "Privacy question"
  },
  {
    "path": "/en-ca/services",
    "hreflang": "en-CA",
    "ogLocale": "en_CA",
    "country": "Canada",
    "schemaType": "CollectionPage",
    "metaTitle": "SEO and Web Services for Canadian Businesses",
    "metaDescription": "All our SEO and web services for Canadian businesses in one place: what each service covers, who it suits and how to get a free first check.",
    "h1": "SEO and web services for Canadian businesses",
    "tagline": "Everything we do, in one place, with a link to each service.",
    "intro": "We help Canadian businesses get found on Google and turn visitors into enquiries. Every service is delivered by the same small team, and you get a written quote in CAD before any work starts. Pick the service that fits, or send us your website and we will tell you where to start.",
    "heroImage": "/img/services-hero.webp",
    "ctaLabel": "Get a free SEO check",
    "sections": [
      {
        "h2": "Which SEO services do we offer?",
        "body": [
          "Each service has its own page with what is included, how it works and answers to common questions:"
        ],
        "bullets": [
          "[SEO services for small business](/en-ca/seo-services-for-small-business): keyword research, service pages, local SEO and monthly reporting for small Canadian businesses.",
          "[Local SEO company](/en-ca/local-seo-company): Google Business Profile, city pages, citations and reviews for Canadian businesses.",
          "[Technical SEO agency](/en-ca/technical-seo-agency): Audits, indexing fixes, site speed and bilingual site setup.",
          "[SEO audit services](/en-ca/seo-audit-services): a full review with local and bilingual checks and a prioritized plan.",
          "[SEO content writing services](/en-ca/seo-content-writing-services): Service, city and blog pages in Canadian English, with French where needed.",
          "[SaaS SEO consultant](/en-ca/saas-seo-consultant): Keyword strategy and pages that bring in trials and demos for software companies."
        ]
      },
      {
        "h2": "Which services are included in every plan?",
        "body": [
          "Some work is part of every project, whichever service you start with:"
        ],
        "bullets": [
          "An SEO audit of your site and the competitors that rank above you.",
          "Technical checks: indexing, site speed and structure.",
          "Keyword research in your country's own search data.",
          "[AI search optimization (AEO and GEO)](/en-ca/ai-seo-agency): answer-first content, schema and FAQs for Google AI Overviews and ChatGPT.",
          "A monthly report in plain language."
        ]
      },
      {
        "h2": "Do you also build websites?",
        "body": [
          "Yes. We build and improve WordPress and custom websites, including online stores, so SEO changes can be made straight away instead of waiting for another supplier.",
          "See our [small business web design](/en-ca/small-business-web-design) page for platforms, the process and what a new site includes."
        ]
      },
      {"h2": "Where can you read more before you decide?", "body": ["These pages answer the questions we hear most before a project starts:"], "bullets": ["[Pricing](/en-ca/pricing): monthly SEO plans by project size, with the SEO audit included.", "[SEO checklist](/en-ca/guides/seo-checklist): the checks we run on every small business site.", "[Guide on how to build a website for a small business](/en-ca/guides/how-to-build-a-website-for-a-small-business): the steps from first plan to launch.", "[SEO glossary](/en-ca/seo-glossary): the terms in SEO reports, in plain English.", "[Our work](/en-ca/our-work) and [about us](/en-ca/about): real projects and the team behind them."]},
      {
        "h2": "Where should you start?",
        "body": [
          "If you are not sure which service you need, start with a free check. Send us your website address and what you want to improve, and we will reply within one business day with the changes that would make the biggest difference."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which service should I choose?",
        "a": "It depends on your goals. Send us your website and we will suggest where to start."
      },
      {
        "q": "Can I combine services?",
        "a": "Yes. Many clients combine local or technical SEO with content writing."
      },
      {
        "q": "Do you require long contracts?",
        "a": "No. The quote sets out what is included, and we do not require long-term commitments."
      }
    ],
    "contactTitle": "Get a free SEO check",
    "contactLead": "Email us your website address and what you would like to improve. We will reply within one business day. It is free and there is no obligation.",
    "mailSubject": "Free SEO check (Canada)"
  },
  {
    "path": "/en-ca/privacy-policy",
    "hreflang": "en-CA",
    "ogLocale": "en_CA",
    "country": "Canada",
    "schemaType": "WebPage",
    "metaTitle": "Privacy Policy: How We Handle Your Data (Canada)",
    "metaDescription": "How we handle personal information you send us by email, how long we keep it, which cookies we use and your rights under PIPEDA.",
    "h1": "Privacy policy",
    "tagline": "How we handle the information you send us.",
    "intro": "This policy explains what personal information we receive through this website, how we use it and what rights you have. It was last updated on December 25, 2026.",
    "heroImage": "/img/about-hero.webp",
    "ctaLabel": "Contact us",
    "sections": [
      {
        "h2": "Who is responsible for your personal information?",
        "body": [
          "The small team behind this website is responsible for the personal information described here. You can contact us at the email address shown at the bottom of every page."
        ]
      },
      {
        "h2": "What information do we collect?",
        "body": [
          "When you email us, we receive the information you choose to send, such as your name, email address, company, website and the content of your message. The English pages of this site have no contact form and do not ask for any other information."
        ]
      },
      {
        "h2": "Why do we use your information?",
        "body": [
          "We use it only to reply to your enquiry and, if you ask, to send you a quote or carry out work for you."
        ]
      },
      {
        "h2": "How long do we keep your information?",
        "body": [
          "Enquiries that do not lead to a project are deleted no later than 12 months after our last contact. Client records are kept for as long as the law requires for accounting."
        ]
      },
      {
        "h2": "Who can see your information?",
        "body": [
          "Your emails are stored with our email provider. We do not sell or rent personal information to anyone."
        ]
      },
      {
        "h2": "Do we use cookies or analytics?",
        "body": [
          "At the moment the English pages of this site do not set analytics or advertising cookies. If we add analytics later, it will only run after you accept it in a cookie banner, and this page will be updated."
        ]
      },
      {
        "h2": "What are your rights?",
        "body": [
          "Under the Personal Information Protection and Electronic Documents Act (PIPEDA) and, for Quebec residents, Quebec's Act respecting the protection of personal information in the private sector, you can ask to see the personal information we hold about you, correct it, or have it deleted. Email us and we will reply within one month. You can also complain to the Office of the Privacy Commissioner of Canada, or the Commission d'accès à l'information du Québec for Quebec residents."
        ]
      }
    ],
    "contactTitle": "Questions about your information?",
    "contactLead": "Email us and we will reply within one business day.",
    "mailSubject": "Privacy question"
  },
  // ---------- SEO audit services x3 and UK technical SEO (batch 5) ----------
  {
    path: "/en-gb/seo-audit-services",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    serviceType: "SEO audit",
    metaTitle: "SEO Audit Services: A Clear Plan for Your Website",
    metaDescription:
      "SEO audit services for UK businesses: technical checks, keywords, content, links and competitors, delivered as a prioritised action plan in plain English.",
    h1: "SEO Audit Services for UK Businesses",
    tagline: "Find out exactly what holds your website back, and what to fix first.",
    intro:
      "An SEO audit is a full health check of your website's search performance. We review the technical set-up, your keywords and content, your links and the competitors that rank above you, then turn the findings into a prioritised action plan. You get clear answers in plain English, not a long export from a tool, and you can carry out the plan yourself, with your developer or with us.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free mini audit",
    bullets: [
      "Technical review: indexing, speed, mobile, structured data and site structure.",
      "Keyword review: what you rank for now and what you should rank for.",
      "Content and on-page review of your most important pages.",
      "Backlink and competitor review against the sites above you.",
      "A prioritised action plan with effort and expected impact for each task.",
    ],
    sections: [
      {
        h2: "What is an SEO audit?",
        body: [
          "An SEO audit is a structured review of everything that affects how your website performs in Google. It answers three questions: what is stopping your pages from ranking, where are the biggest opportunities, and what should you do first.",
          "A good audit combines data from Google Search Console, crawling tools and keyword tools with a manual review by someone who understands your business. Tools find issues; judgement decides which ones matter.",
        ],
      },
      {
        h2: "What do our SEO audit services include?",
        body: ["Every audit covers five areas:"],
        table: {
          head: ["Area", "What we check", "Typical findings"],
          rows: [
            ["Technical", "Indexing, crawl errors, redirects, speed, mobile, schema", "Pages left out of Google, slow templates, duplicate URLs"],
            ["Keywords", "Current rankings, missing topics, search intent", "Pages targeting the wrong keyword or none at all"],
            ["On-page and content", "Titles, headings, depth, internal links", "Thin service pages, missing location pages"],
            ["Links", "Referring domains, anchor text, toxic patterns", "Few links to key pages, risky past link building"],
            ["Competitors", "Who ranks above you and why", "Content gaps and quick wins"],
          ],
        },
      },
      {
        h2: "What does the audit report look like?",
        body: [
          "You receive a written report that starts with a one page summary: the five to ten changes that will make the biggest difference, in order. After that come the detailed findings for each area, with screenshots, affected URLs and clear instructions.",
          "Every task is marked with who should do it (you, your developer or a writer), how much effort it takes and what impact we expect. We also walk you through the report on a video call, so nothing is left unclear.",
        ],
      },
      {
        h2: "When does a business need an SEO audit?",
        body: ["An audit is the right first step in these situations:"],
        bullets: [
          "Traffic or enquiries from Google have dropped.",
          "You are planning a new website or a move to a new platform.",
          "You have invested in SEO but cannot see what it brings in.",
          "A new competitor has overtaken you in the results.",
          "You want an independent second opinion on your current agency's work.",
        ],
      },
      {
        h2: "How long does an SEO audit take?",
        body: [
          "A small business website of up to about 50 pages usually takes one to two weeks from access to report. Larger sites and online shops take longer, because there are more templates and URLs to check. You get a timeline with the quote.",
        ],
      },
      {
        h2: "What happens after the audit?",
        body: [
          "The plan is yours to use however you like. Many clients ask us to carry out the technical fixes and content changes, because we also build websites and write content, but there is no obligation. If you want ongoing help, see our [local SEO services](/en-gb/local-seo-services) and [SEO content writing services](/en-gb/seo-content-writing-services).",
        ],
      },
      {
        h2: "How much does an SEO audit cost in the UK?",
        body: [
          "The price depends on the size of your website and how deep the review needs to go. You get a fixed price in GBP before we start, so the cost does not grow during the work. The free mini audit below is a good way to see how we work first.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website address and what you want to improve.",
      "We send a free mini audit with the three biggest issues within one working day.",
      "If you want the full audit, you get a fixed price quote in GBP.",
    ],
    faq: [
      { q: "What is included in an SEO audit?", a: "A technical review, a keyword review, an on-page and content review, a backlink review and a competitor review, turned into a prioritised action plan." },
      { q: "How long does an SEO audit take?", a: "Usually one to two weeks for a small business website, longer for large sites and online shops." },
      { q: "What access do you need?", a: "Read access to Google Search Console and Google Analytics 4. For the free mini audit we only need your website address." },
      { q: "Will you fix the issues you find?", a: "If you want us to. We can carry out technical and content fixes, or brief your developer and writers." },
      { q: "Is an automated SEO audit tool enough?", a: "Tools are useful for finding issues, but they list hundreds of warnings without telling you which ones matter. A manual review sets the priorities." },
      { q: "How often should a website be audited?", a: "Once a year for most small businesses, and always before a redesign or platform change." },
      { q: "Can you guarantee better rankings after the audit?", a: "No one can honestly guarantee rankings. The audit shows exactly what to change to give your pages the best chance." },
    ],
    contactTitle: "Get a free mini audit",
    contactLead:
      "Email us your website address and what you would like to improve. We will reply within one working day with the three biggest issues we see. It is free and there is no commitment.",
    mailSubject: "Free mini SEO audit (UK)",
  },
  {
    path: "/en-us/seo-audit-services",
    hreflang: "en-US",
    ogLocale: "en_US",
    country: "United States",
    serviceType: "SEO audit",
    metaTitle: "SEO Audit Services With a Prioritized Action Plan",
    metaDescription:
      "SEO audit services for US websites: technical, content, keyword, backlink and competitor analysis with a prioritized fix list and a walkthrough call.",
    h1: "SEO Audit Services With a Prioritized Action Plan",
    tagline: "A manual, in-depth review of your site that tells you what to fix, in what order and why.",
    intro:
      "Our SEO audit services give you a complete picture of how your website performs in search and what is holding it back. We combine data from Google Search Console and professional crawlers with a hands-on review, then deliver a prioritized action plan your team can start on the same day. Every audit ends with a walkthrough call so you know exactly what to do next.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free mini audit",
    bullets: [
      "A full technical SEO audit, including indexing, speed and site architecture.",
      "Keyword and content gap analysis against your top competitors.",
      "Backlink profile review with risks and opportunities.",
      "A prioritized fix list with effort and expected impact.",
      "A walkthrough call with your team or developer.",
    ],
    sections: [
      {
        h2: "What does a professional SEO audit cover?",
        body: [
          "A professional SEO audit looks at the four things that decide whether a page ranks: whether search engines can crawl and index it, whether it matches what people search for, whether it is better than competing pages and whether other sites trust it enough to link to it.",
          "Free tools can flag surface issues, but they cannot tell you which of their hundreds of warnings actually cost you traffic. That is what a manual audit adds.",
        ],
      },
      {
        h2: "What is included in our SEO audit?",
        body: ["Every audit includes these parts:"],
        bullets: [
          "Technical audit: Search Console coverage, crawl errors, redirects, canonicals, Core Web Vitals, mobile usability, structured data and JavaScript rendering.",
          "Keyword audit: current rankings, cannibalization, missed keywords and pages that target the wrong search intent.",
          "Content audit: thin, outdated or duplicate pages and the topics competitors cover that you do not.",
          "On-page audit: titles, meta descriptions, headings and internal linking on your key pages.",
          "Backlink audit: referring domains, anchor text and any risky links from past campaigns.",
          "Competitor analysis: the sites that outrank you, how they do it and where they are weak.",
        ],
      },
      {
        h2: "How do we prioritize the findings?",
        body: ["Each finding gets a score so you can see at a glance what matters most:"],
        table: {
          head: ["Priority", "What it means", "Example"],
          rows: [
            ["Critical", "Blocks rankings right now", "Key pages set to noindex or blocked in robots.txt"],
            ["High", "Large impact, reasonable effort", "Service pages competing for the same keyword"],
            ["Medium", "Clear improvement over time", "Slow templates, weak internal links"],
            ["Low", "Nice to have", "Minor schema warnings"],
          ],
        },
        after: ["You start at the top and work down, so your effort goes where the return is highest."],
      },
      {
        h2: "Who should get an SEO audit?",
        body: ["An audit pays off most for these businesses:"],
        bullets: [
          "Companies whose organic traffic or leads have dropped.",
          "Teams planning a redesign, rebrand or platform migration.",
          "Businesses that have paid for SEO and want an honest second opinion.",
          "Growing companies that need a roadmap before hiring SEO help.",
          "Sites hit by a Google update that want to know why.",
        ],
      },
      {
        h2: "How long does an SEO audit take?",
        body: [
          "Most small and mid-size business sites take one to two weeks from the day we get access. Large sites and ecommerce stores take longer. The quote includes a delivery date.",
        ],
      },
      {
        h2: "Can you implement the fixes?",
        body: [
          "Yes. We build and fix WordPress, Shopify and custom sites, so we can carry out most technical changes ourselves. See our [technical SEO services](/en-us/technical-seo-services) and [SEO content writing services](/en-us/seo-content-writing-services). You are free to use the plan with your own team instead.",
        ],
      },
      {
        h2: "How much does an SEO audit cost?",
        body: [
          "Pricing depends on the size and complexity of your site. You get a fixed price in USD before we start, so there are no surprises. The free mini audit is a quick way to see how we work.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website and your main goals.",
      "We send a free mini audit with your top three issues within one business day.",
      "If you want the full audit, you get a fixed price quote in USD.",
    ],
    faq: [
      { q: "What is an SEO audit?", a: "A complete review of the technical, content, keyword and backlink factors that affect how your site ranks, with a prioritized action plan." },
      { q: "How much does an SEO audit cost?", a: "It depends on the size of your site. You get a fixed price quote in USD before work starts." },
      { q: "How long does it take?", a: "Usually one to two weeks for small and mid-size sites, longer for large sites." },
      { q: "What do you need from us?", a: "Read access to Google Search Console and Google Analytics 4. The free mini audit needs only your URL." },
      { q: "Do you fix the problems too?", a: "Yes, if you want. We implement technical and content fixes or brief your developers." },
      { q: "Why not just use a free audit tool?", a: "Free tools list issues without context. A manual audit tells you which ones cost you traffic and what to do first." },
      { q: "Do you guarantee rankings after the audit?", a: "No one can honestly guarantee rankings. The audit gives you the clearest path to better results." },
    ],
    contactTitle: "Get a free mini audit",
    contactLead:
      "Email us your website and main goals. We will reply within one business day with the three biggest issues we see. It is free and there is no obligation.",
    mailSubject: "Free mini SEO audit (US)",
  },
  {
    path: "/en-ca/seo-audit-services",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    serviceType: "SEO audit",
    metaTitle: "SEO Audit Services for Canadian Websites",
    metaDescription:
      "SEO audit services for Canadian businesses: technical, local, content and link review with a prioritized plan, including bilingual English and French sites.",
    h1: "SEO Audit Services for Canadian Websites",
    tagline: "A clear, prioritized plan for your website, including local and bilingual checks.",
    intro:
      "Our SEO audit services show Canadian businesses what is holding their website back in Google and what to fix first. We check the technical set-up, local signals, content, links and the competitors in your city, and for bilingual sites the English and French versions. You receive a prioritized plan in plain language and a walkthrough call to go through it.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free mini audit",
    bullets: [
      "Technical review of indexing, speed, mobile and site structure.",
      "Local review: Google Business Profile, city pages and citations.",
      "Content and keyword review based on Canadian search data.",
      "English and French setup checked for bilingual sites.",
      "A prioritized plan with effort and expected impact.",
    ],
    sections: [
      {
        h2: "What is an SEO audit?",
        body: [
          "An SEO audit is a detailed review of everything that affects your website's visibility on Google. It finds the problems that block rankings, the opportunities you are missing and the order in which to tackle them.",
          "For many Canadian businesses local search matters as much as the website itself, so our audits always include your Google Business Profile and local signals.",
        ],
      },
      {
        h2: "What do we check in a Canadian SEO audit?",
        table: {
          head: ["Area", "What we review"],
          rows: [
            ["Technical", "Indexing, crawl errors, redirects, speed, mobile and structured data"],
            ["Local", "Google Business Profile, city pages, NAP consistency on Canadian directories"],
            ["Keywords", "Canadian search volumes, intent and gaps against local competitors"],
            ["Content", "Service and city pages, thin or duplicate content"],
            ["Language", "Hreflang, URL structure and French content for bilingual sites"],
            ["Links", "Referring domains, Canadian links and risky patterns"],
          ],
        },
        body: ["Our audits cover six areas:"],
      },
      {
        h2: "Why use Canadian search data?",
        body: [
          "Search volumes and competition in Canada are often very different from the United States. A keyword that is impossible in the US can be easy to win in Calgary or Halifax, and Canadians sometimes use different terms and spelling. We base every recommendation on Canadian data and the results Google shows to Canadian searchers.",
        ],
      },
      {
        h2: "What does the report include?",
        body: [
          "The report opens with a short summary of the most important changes, in order. Detailed findings follow, with affected pages and clear instructions, and each task is marked with effort, expected impact and who should do it. We go through the report with you on a video call.",
        ],
      },
      {
        h2: "When should you order an SEO audit?",
        body: ["An audit is worth it when:"],
        bullets: [
          "Your traffic or calls from Google have dropped.",
          "You are about to redesign or move your website.",
          "You are adding French pages or a new city.",
          "You want a second opinion on your current SEO provider.",
          "You are starting SEO and need a plan.",
        ],
      },
      {
        h2: "What happens after the audit?",
        body: [
          "You can carry out the plan yourself, with your developer or with us. We can fix technical issues through our [technical SEO agency service](/en-ca/technical-seo-agency) and build local visibility with our [local SEO company service](/en-ca/local-seo-company).",
        ],
      },
      {
        h2: "How much does an SEO audit cost in Canada?",
        body: [
          "The cost depends on the size of your website, the number of locations and whether it is bilingual. You get a fixed price in CAD before work starts.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website and the cities you serve.",
      "We send a free mini audit with your three biggest issues within one business day.",
      "If you want the full audit, you get a fixed price quote in CAD.",
    ],
    faq: [
      { q: "What does an SEO audit include?", a: "A technical, local, keyword, content, language and link review, with a prioritized action plan." },
      { q: "Do you audit bilingual websites?", a: "Yes. We check hreflang, URL structure and the French content for English and French sites." },
      { q: "How long does an audit take?", a: "Usually one to two weeks for a small business website." },
      { q: "Do you check our Google Business Profile?", a: "Yes, local signals are part of every Canadian audit." },
      { q: "Can you fix the issues you find?", a: "Yes, if you want. We can carry out the fixes or brief your developer." },
      { q: "Do you work with businesses across Canada?", a: "Yes. We work remotely with businesses in every province and territory." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. The audit shows the clearest path to better results." },
    ],
    contactTitle: "Get a free mini audit",
    contactLead:
      "Email us your website and the cities you serve. We will reply within one business day with the three biggest issues we see. It is free and there is no obligation.",
    mailSubject: "Free mini SEO audit (Canada)",
  },
  {
    path: "/en-gb/technical-seo-services",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    serviceType: "Technical SEO",
    metaTitle: "Technical SEO Services for UK Business Websites",
    metaDescription:
      "Technical SEO services for UK websites: indexing fixes, site speed, Core Web Vitals, schema, migrations and site structure, prioritised by impact.",
    h1: "Technical SEO Services for UK Business Websites",
    tagline: "We fix the technical issues that stop Google from crawling, indexing and ranking your pages.",
    intro:
      "Technical SEO services make sure Google can reach, read and index every page that matters on your website. We find the problems, rank them by their effect on traffic and enquiries, and then fix them ourselves or give your developer clear instructions. You get plain English explanations and a short report on every change.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Get a free technical check",
    bullets: [
      "Indexing fixes: robots.txt, sitemaps, canonicals, noindex and redirects.",
      "Site speed and Core Web Vitals, measured on mobile.",
      "Structured data for your business, services and FAQs.",
      "Safe website migrations with full redirect maps.",
      "Fixes done by us on WordPress, Shopify and custom sites.",
    ],
    sections: [
      {
        h2: "What do technical SEO services involve?",
        body: [
          "Technical SEO is the work on the structure and code of a website that decides whether search engines can crawl and index it properly. It sits underneath content and links: if Google cannot reach a page or sees five versions of it, the best copy in the world will not rank.",
          "Typical work includes fixing indexing problems, cleaning up redirects and duplicate URLs, speeding up templates, adding structured data and making sure important pages are only a few clicks from the homepage.",
        ],
      },
      {
        h2: "Which technical issues do we see most on UK websites?",
        table: {
          head: ["Issue", "Why it matters", "Our fix"],
          rows: [
            ["Crawled but not indexed pages", "Pages exist but never appear in Google", "Improve content and internal links, fix canonicals"],
            ["Redirect chains after redesigns", "Lost link value and slower crawling", "One clean 301 from each old URL"],
            ["Slow page builders and plugins", "Poor Core Web Vitals on mobile", "Lighter templates, image compression, caching"],
            ["Duplicate URLs", "Rankings split between versions", "Canonical tags and parameter rules"],
            ["No structured data", "No rich results, weaker understanding", "LocalBusiness, Service, Article and FAQ schema"],
          ],
        },
        body: ["These problems come up again and again:"],
      },
      {
        h2: "How do we keep rankings safe during a website migration?",
        body: [
          "Most traffic losses after a new website come from missing or wrong redirects. Before launch we list every URL that has traffic or links, map it to its new address and test the redirects on a staging site. After launch we check Google Search Console every week until the new URLs have taken over.",
          "If you are planning a redesign or a move to a new platform, involve us before the new site is built, not after.",
        ],
      },
      {
        h2: "How do our technical SEO services work?",
        ordered: true,
        body: ["Every project follows the same steps:"],
        bullets: [
          "Read access to Google Search Console and Google Analytics 4.",
          "A full crawl plus a manual review of templates and key pages.",
          "A prioritised plan agreed with you before any change is made.",
          "Fixes made by us, or detailed tickets for your developer.",
          "Checks in Search Console after each change and a monthly summary.",
        ],
      },
      {
        h2: "Is technical SEO a one-off job or ongoing?",
        body: [
          "Both are possible. Many sites need a one-off clean-up after an [SEO audit](/en-gb/seo-audit-services) and then only occasional checks. Larger sites, online shops and sites that publish often benefit from monthly monitoring, because new pages, plugins and updates keep creating new issues.",
        ],
      },
      {
        h2: "How much do technical SEO services cost in the UK?",
        body: [
          "The price depends on the size of the site, the platform and how many fixes we make ourselves. You get a written quote in GBP before any work starts, and you only pay for work you have approved.",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "Email us your website address and what worries you, such as a traffic drop.",
      "We run a free technical check and reply within one working day.",
      "If you want our help, you get a written quote in GBP before any work starts.",
    ],
    faq: [
      { q: "What are technical SEO services?", a: "Work on a website's structure and code so that search engines can crawl, index and understand it: indexing, speed, redirects, duplicate URLs, schema and site structure." },
      { q: "Do I need technical SEO if my site is new?", a: "Yes. Fixing the basics at launch is far cheaper than fixing them later, especially redirects and structure." },
      { q: "Can you work on WordPress and Shopify?", a: "Yes, and on custom sites built with frameworks such as Next.js." },
      { q: "Can you help with a website migration?", a: "Yes. We map every old URL, set up 301 redirects and monitor Search Console after launch." },
      { q: "How long until technical fixes help?", a: "Some fixes work within days. Most take a few weeks because Google has to recrawl the pages." },
      { q: "Do you work with businesses across the UK?", a: "Yes. We work remotely with businesses in England, Scotland, Wales and Northern Ireland." },
      { q: "Can you guarantee rankings?", a: "No one can honestly guarantee rankings. Technical SEO removes what holds your pages back." },
    ],
    contactTitle: "Get a free technical check",
    contactLead:
      "Email us your website address and what you want to fix. We will reply within one working day with the most important technical issues. It is free and there is no commitment.",
    mailSubject: "Free technical SEO check (UK)",
  },
];

// Pages that give each English market the same set as the Swedish site (27 Dec 2026).
EN_PAGES.push(...EN_FULL_GB, ...EN_FULL_US, ...EN_FULL_CA);

// Worldwide pages in the root (29 Dec 2026).
EN_PAGES.push(...EN_GLOBAL);
// Pricing pages (root, UK, US, Canada) with own prices by project size: src/data/pricing.js
EN_PAGES.push(...PRICING_PAGES);
// AI search service pages: AI SEO hub, AEO and GEO (DRAFT 30 Dec 2026, publish one at a time): src/data/aiSearch.js
EN_PAGES.push(...AI_PAGES);
// Personal profile pages for Asad Amin and Aqsa (DRAFT 30 Dec 2026, no Swedish version): src/data/people.js
EN_PAGES.push(...PERSON_PAGES);

// Articles per country (29 Dec 2026).
EN_PAGES.push(...EN_ARTICLES.filter(isLive));

export const getEnPage = (path) => EN_PAGES.find((p) => p.path === path);
