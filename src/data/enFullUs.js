// US pages that match the rest of the Swedish site (27 Dec 2026): SEO for small business, web design,
// pricing, glossary, our work, 2 guides and 3 city pages. US English, USD. Keywords and SERP checks:
// seo/portfolio/raw/full-set-serp-2026-12-27.md. No prices, reviews or results we cannot show.
import { PROJECTS } from "@/data/projects";

const US = { hreflang: "en-US", ogLocale: "en_US", country: "United States" };

const contactUs = (title, lead, subject) => ({ contactTitle: title, contactLead: lead, mailSubject: subject });

const workBullets = (projects) =>
  projects.filter((p) => p.show).map((p) => `${p.name} (${p.typeEn || p.type.replace("Sverige", "Sweden")}): ${p.textEn || p.text}`);

export const EN_FULL_US = [
  {
    ...US,
    path: "/en-us/seo-services-for-small-business",
    serviceType: "Search engine optimization",
    metaTitle: "SEO Services for Small Business: Plans That Bring Leads",
    metaDescription:
      "SEO services for small businesses in the US: keyword research, service pages, local SEO, technical fixes and monthly reports, with a written quote in USD.",
    h1: "SEO Services for Small Businesses",
    tagline: "Focused SEO for small companies that need more calls and leads from Google.",
    intro:
      "Our SEO services for small businesses cover what a smaller company actually needs to win on Google: research into what customers search for, pages built around those searches, local SEO, technical fixes and a short monthly report. We work with contractors, clinics, consultants, law and accounting firms and other service businesses across the US, and we explain every step without jargon.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO review",
    bullets: [
      "Keyword research based on real searches in your market.",
      "Service and city pages written to rank and convert visitors into leads.",
      "Google Business Profile optimization for local searches.",
      "Technical fixes on WordPress, Shopify and custom sites, done by us.",
      "Monthly reports focused on clicks and leads, not vanity metrics.",
    ],
    sections: [
      {
        h2: "What is included in small business SEO?",
        body: [
          "For most small businesses, a few pages do the heavy lifting: the homepage, one page per service and pages for the cities you serve. We find the searches with buying intent, match each one to the right page and fix whatever stops Google from ranking those pages.",
          "We do not sell packages of hours or bulk links. Every task in your plan connects to a keyword, a page or a technical issue you can see.",
        ],
      },
      {
        h2: "Is SEO worth it for a small business?",
        body: [
          "People who search for a service are usually ready to hire. Ranking for those searches brings leads every month without paying per click as you do with Google Ads. Small businesses with strong, specific service pages often outrank bigger competitors whose pages are generic.",
          "SEO takes time. Expect several months before the full effect shows, so it works best alongside other marketing.",
        ],
      },
      {
        h2: "What happens in the first months?",
        table: {
          head: ["Stage", "Work", "Outcome"],
          rows: [
            ["Month 1", "Audit, keyword research and page plan", "A prioritized list of pages and fixes"],
            ["Months 2 to 3", "New or rewritten service pages, technical fixes, local SEO", "Pages that match real searches and load fast"],
            ["Month 4 and on", "New content, internal links, updates and reporting", "Steady growth in clicks and leads"],
          ],
        },
      },
      {
        h2: "Do you handle technical SEO too?",
        body: [
          "Yes. Speed, indexing, redirects and structured data are part of every plan. For larger sites we also offer dedicated [technical SEO services](/en-us/technical-seo-services) and a one-off [SEO audit](/en-us/seo-audit-services).",
        ],
      },
      {
        h2: "Can you build or redesign our website?",
        body: [
          "Yes. We build websites as well, so we make technical changes ourselves. If your site is slow or outdated, our [small business web design services](/en-us/small-business-web-design-services) may be the right first step.",
        ],
      },
      {
        h2: "How do we get started?",
        ordered: true,
        body: ["Three simple steps:"],
        bullets: [
          "Email us your website and the services you want more leads for.",
          "We review it for free and reply within one business day.",
          "You get a written plan and a quote in USD before any work begins.",
        ],
      },
      {"h2": "What SEO mistakes do small business websites make?", "bullets": ["One page for every service, so none of them can rank on its own.", "Copy about the company instead of answers to what customers search for.", "A Google Business Profile with the wrong category or missing services.", "Slow themes and plugins that fail Core Web Vitals on mobile.", "Redesigns launched without redirects, losing existing rankings."]},
      {"h2": "How do you report results?", "body": ["Every month you get a short report: clicks and impressions from Search Console, the pages and searches that grew, leads from organic search in Analytics, what we did and what is next. No vanity metrics."]},
      {"h2": "Which types of business do we help most?", "body": ["Most clients in the US are service businesses where one new customer is worth a lot: trades and home services, clinics and therapists, accountants, solicitors and other advisers, cleaning companies, consultants and local studios. We also work with small B2B and software companies. What they share is a website that should bring inquiries but does not yet show up for the searches that matter."]},
      {"h2": "How do you choose which pages to build first?", "body": ["We sort every keyword by three things: how many people search for it, how strong the pages ranking today are, and how likely a searcher is to become a customer. Searches with buying intent and weak competition go first, because they can bring inquiries soonest. Bigger, harder keywords come later, once the site has earned more trust from Google."], "table": {"head": ["Priority", "Typical searches", "Why"], "rows": [["First", "Service plus city, urgent searches", "High intent, often weaker competition"], ["Second", "Service pages without a city", "More volume, more competition"], ["Third", "Guides and questions", "Builds trust and links to service pages"]]}},
    ],
    faq: [
      { q: "How much do small business SEO services cost?", a: "It depends on the number of pages and fixes needed. You get a written quote in USD after a free review." },
      { q: "How long does SEO take?", a: "Technical fixes can help within weeks. New pages usually take three to six months to reach their full ranking." },
      { q: "Do you work with one-person businesses?", a: "Yes. Many of our clients are solo owners and small teams." },
      { q: "Is there a long-term contract?", a: "No. Monthly plans can be canceled at the end of any month." },
      { q: "Can you guarantee a number one ranking?", a: "No one can honestly guarantee rankings. We focus on the work that drives rankings and leads." },
      { q: "Do you work with businesses in every state?", a: "Yes. We work remotely with businesses across the US." },
    ],
    ...contactUs(
      "Get a free SEO review",
      "Email us your website and the services you want to rank for. We will reply within one business day with what we would fix first. It is free and there is no obligation.",
      "Free SEO review (US small business)",
    ),
  },
  {
    ...US,
    path: "/en-us/small-business-web-design-services",
    serviceType: "Website design",
    metaTitle: "Small Business Web Design Services That Rank",
    metaDescription:
      "Small business web design services in the US: fast, mobile-first websites on WordPress, Shopify or custom code, built with SEO and lead capture in mind.",
    h1: "Small Business Web Design Services",
    tagline: "Fast, professional websites that are built to be found on Google and to turn visitors into leads.",
    intro:
      "We design and build websites for small businesses across the US: service companies, contractors, clinics, consultants and online stores. Every site is mobile-first, fast and set up for SEO from day one, so you do not have to rebuild it later to rank. You get a site you can update yourself and a team that explains every decision in plain English.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Request a quote",
    bullets: [
      "Custom design on WordPress with Elementor, Shopify or hand-coded sites.",
      "Mobile-first layouts that pass Core Web Vitals.",
      "Clear service pages, contact forms and calls to action.",
      "SEO built in: titles, headings, schema, sitemap and redirects.",
      "Online stores for businesses that sell products, as part of web development.",
    ],
    sections: [
      {
        h2: "What should a small business website include?",
        body: [
          "Most small business websites need a focused set of pages: a homepage, one page per main service, an about page, a contact page with a form and a privacy policy. Each page should answer what customers want to know before they call.",
          "Service pages matter most for search and for leads. We write or edit them around the searches your customers make, so the site starts ranking instead of waiting for a separate SEO project.",
        ],
      },
      {
        h2: "Which platform is best for a small business?",
        table: {
          head: ["Platform", "Best for", "Keep in mind"],
          rows: [
            ["WordPress with Elementor", "Service businesses that want to edit pages", "Flexible; needs updates and good hosting"],
            ["Shopify", "Businesses selling products online", "Hosting and payments built in; monthly fees and apps"],
            ["Custom code (for example Next.js)", "Sites where speed and control matter most", "Very fast and secure; edits usually need a developer"],
          ],
        },
        after: ["We recommend a platform once we understand how your business works."],
      },
      {
        h2: "How do you build SEO into a new website?",
        body: [
          "We plan the page structure around keywords, give each page one clear topic, write unique titles and meta descriptions, add structured data and make sure the site is fast on mobile. When we replace an old site, every old URL gets a 301 redirect so you keep the rankings you have.",
          "After launch we submit the sitemap to Google Search Console and confirm the pages are indexed.",
        ],
      },
      {
        h2: "What does the process look like?",
        ordered: true,
        body: ["A typical project:"],
        bullets: [
          "A call or email about your business, customers and goals.",
          "A page plan and a fixed written quote in USD.",
          "Homepage and one service page designed for your approval.",
          "Full build, content and mobile testing.",
          "Launch, redirects, Search Console setup and a short training session.",
        ],
      },
      {
        h2: "Do you make websites accessible?",
        body: [
          "We follow common accessibility practices, such as readable contrast, alt text on images, keyboard-friendly menus and clear form labels. This helps every visitor and supports SEO. For specific legal requirements, ask your own legal adviser.",
        ],
      },
      {"h2": "What does every website we build include?", "bullets": ["A page plan based on keyword research.", "Mobile-first design tested on real phones.", "Contact forms, click-to-call numbers and clear calls to action.", "Structured data for your business and services.", "A privacy policy and accessibility basics.", "Google Search Console and Analytics set up at launch.", "A short training session so you can edit the site yourself."]},
      {"h2": "How do you make a small business website fast?", "bullets": ["A light theme or custom code instead of a heavy page builder template.", "Images compressed and served in modern formats at the right size.", "Only the plugins or apps the site really needs.", "Good hosting close to your customers, with caching.", "Fonts and scripts loaded only where they are used."], "after": ["Speed matters for customers on phones and for Google's Core Web Vitals, so we test every page before launch."]},
      {"h2": "Should you redesign or rebuild your current site?", "body": ["If your current site loads reasonably, ranks for some searches and you can edit it, a redesign of key pages is often enough. If it is slow, hard to update, built on an old theme or missing pages for your main services, a rebuild is usually cheaper over time. We look at your site and Search Console data first and tell you honestly which one we would choose."]},
    ],
    faq: [
      { q: "How much does a small business website cost?", a: "It depends on the number of pages, the platform and whether you need a store. You get a fixed written quote in USD before work starts." },
      { q: "How long does a website take?", a: "A small service website usually takes a few weeks from approved design to launch, depending on content." },
      { q: "Can I update the site myself?", a: "Yes, on WordPress and Shopify. We show you how." },
      { q: "Do you write the content?", a: "We can write or edit it for SEO, or use content you already have." },
      { q: "Will I lose rankings with a redesign?", a: "Not if redirects are done right. We map every old URL before launch." },
      { q: "Do you build online stores?", a: "Yes, on Shopify or WooCommerce, as part of our web development work." },
    ],
    ...contactUs(
      "Request a website quote",
      "Email us what your business does, the pages you think you need and sites you like. We will reply within one business day.",
      "Website quote (US)",
    ),
  },
  {
    ...US,
    path: "/en-us/pricing",
    schemaType: "WebPage",
    metaTitle: "SEO Cost and Website Pricing: What You Pay For",
    metaDescription:
      "What SEO and a small business website cost: the pricing models we use, the factors that change the price and how our written quotes in USD work.",
    h1: "SEO Cost and Website Pricing",
    tagline: "How we price SEO and websites, and what makes a project cost more or less.",
    intro:
      "SEO cost and website pricing depend on how much work your business really needs. We do not publish a fixed price list, because a five-page site for a local contractor and a fifty-page site for a multi-location clinic are very different projects. Every client gets a free review and a written quote in USD before any work starts. Here is how we price and what changes the cost.",
    heroImage: "/img/services-hero.webp",
    ctaLabel: "Get a free quote",
    sections: [
      {
        h2: "How is SEO usually priced?",
        table: {
          head: ["Pricing model", "How it works", "Best for"],
          rows: [
            ["Monthly retainer", "A fixed monthly fee for an agreed scope", "Ongoing SEO, where results build over months"],
            ["Project", "A fixed price for a defined job", "An SEO audit, a site migration or page rewrites"],
            ["Hourly", "Billed by the hour", "Consulting calls and small fixes"],
          ],
        },
        after: ["Many small businesses start with an [SEO audit](/en-us/seo-audit-services) and move to a monthly plan once priorities are clear."],
      },
      {
        h2: "What affects the cost of SEO?",
        bullets: [
          "How competitive your keywords and your local market are.",
          "How many pages need to be written or rewritten.",
          "The technical condition and platform of your website.",
          "Whether you need SEO for one city or several locations.",
          "How much reporting and communication you want.",
        ],
      },
      {
        h2: "How much does a website cost?",
        body: [
          "A small business website's price depends mainly on the number of pages, the platform and how much content we write. A simple service site is a smaller job than an online store with products, payments and shipping options.",
          "Our website quotes are fixed: we agree pages and features in writing, and the price only changes if you ask for something extra.",
        ],
      },
      {
        h2: "What costs come on top of the build?",
        table: {
          head: ["Cost", "Who pays", "Notes"],
          rows: [
            ["Domain name", "You, yearly", "Registered in your name so you always own it"],
            ["Hosting", "You, monthly or yearly", "Included with Shopify; chosen with you for WordPress"],
            ["Premium plugins or apps", "You, if needed", "We only suggest paid add-ons when they are worth it"],
            ["Ongoing changes", "Optional", "Ask us when needed, or edit the site yourself"],
          ],
        },
      },
      {
        h2: "How do our quotes work?",
        ordered: true,
        body: ["Every project starts the same way:"],
        bullets: [
          "Email us your website or describe what you want built.",
          "We review it for free and reply within one business day.",
          "You get a written quote in USD with tasks, timeline and price.",
          "Work starts only after you approve it.",
        ],
      },
    ],
    faq: [
      { q: "Why are there no fixed prices on this page?", a: "Because the right amount of work varies a lot. A written quote after a free review is fairer than a package that does not fit." },
      { q: "Are sales taxes included in your quotes?", a: "Each quote states clearly how taxes apply to your project." },
      { q: "Do I need a long contract for SEO?", a: "No. Monthly plans can be canceled at the end of any month." },
      { q: "Do I own my website and domain?", a: "Yes. The domain is in your name and the site is yours once paid for." },
      { q: "Can I start small?", a: "Yes. A one-off audit or a single service page is a good first step." },
    ],
    ...contactUs(
      "Get a free quote",
      "Email us your website or describe the site you need. We will reply within one business day with questions or a first estimate in USD.",
      "Quote request (US)",
    ),
  },
  {
    ...US,
    path: "/en-us/seo-glossary",
    schemaType: "DefinedTermSet",
    metaTitle: "SEO Glossary: 15 SEO Terms Business Owners Should Know",
    metaDescription:
      "SEO glossary for business owners: SEO terms like keyword, SERP, backlink, CTR, indexing, canonical tag, Core Web Vitals and search intent, explained simply.",
    h1: "SEO Glossary: SEO Terms Explained Simply",
    tagline: "The SEO terms you will see in reports and agency proposals, each explained in a sentence or two.",
    intro:
      "SEO is full of jargon. This glossary explains the terms business owners run into most often in SEO reports, audits and proposals, in plain language and with a quick example where it helps.",
    heroImage: "/img/content-writing-workspace.webp",
    ctaLabel: "Ask us a question",
    sections: [
      { h2: "What is a keyword?", body: ["The word or phrase people type into Google, such as \"roof repair Phoenix\". Each important page should target one main keyword and its close variations."] },
      { h2: "What is a SERP?", body: ["Search engine results page: what Google shows after a search, including ads, the local map pack and organic results."] },
      { h2: "What is organic traffic?", body: ["Visitors who reach your site from unpaid search results rather than ads."] },
      { h2: "What is a backlink?", body: ["A link from another website to yours. Relevant links from trusted sites signal that your pages are worth ranking."] },
      { h2: "What is CTR?", body: ["Click-through rate: the percentage of people who click your result after seeing it. 1,000 impressions and 30 clicks means a 3% CTR."] },
      { h2: "What is indexing?", body: ["Google storing a page in its index so it can appear in results. A page that is not indexed cannot rank."] },
      { h2: "What is a canonical tag?", body: ["Code that tells Google which URL is the main version when several URLs show the same content."] },
      { h2: "What is alt text?", body: ["A short text description of an image. It helps screen reader users and helps Google understand images."] },
      { h2: "What is a nofollow link?", body: ["A link marked so it does not pass ranking value. Paid links should be marked sponsored, a related attribute."] },
      { h2: "What are Core Web Vitals?", body: ["Google's metrics for loading, responsiveness and visual stability, measured on real devices."] },
      { h2: "What is the local map pack?", body: ["The map with three business listings Google shows for local searches. Your Google Business Profile decides whether you appear there."] },
      { h2: "What is an SEO audit?", body: ["A review of a site's technical health, content and links that ends with a prioritized fix list. See our [SEO audit services](/en-us/seo-audit-services)."] },
      { h2: "What is search intent?", body: ["The goal behind a search: to learn, compare or buy. A page ranks best when it matches the intent of its keyword."] },
      { h2: "What is a 301 redirect?", body: ["A permanent redirect from an old URL to a new one, which keeps most of the old page's ranking value."] },
      { h2: "What is domain authority?", body: ["A score from SEO tools that estimates how strong a site's backlink profile is. Google does not use these scores, but they help compare competitors."] },
      { h2: "What is AEO?", body: ["Answer engine optimization: making your pages easy for answer engines such as Google AI Overviews, ChatGPT and Perplexity to read and quote. It relies on clear answers, FAQs and structured data."] },
      { h2: "What is GEO?", body: ["Generative engine optimization: helping AI tools that write their own answers mention, describe and link to your business correctly. It builds on SEO with clear facts, consistent business details and content worth citing."] },
      { h2: "What are Google AI Overviews?", body: ["The AI-written summaries Google shows above some search results, with links to the pages it used. Pages that rank well and answer the question clearly are more likely to be linked."] },
    ],
    faq: [
      { q: "What does SEO stand for?", a: "Search engine optimization: improving a website so it ranks higher in unpaid search results." },
      { q: "What is the difference between SEO and PPC?", a: "SEO earns unpaid traffic from organic results; PPC means paying for each click on an ad." },
      { q: "Where do I find my CTR and rankings?", a: "In Google Search Console, under Performance." },
    ],
    ...contactUs(
      "Have a question about your SEO report?",
      "Email us the report or the term you are unsure about. We will explain it in plain English, free.",
      "SEO question (US)",
    ),
  },
  {
    ...US,
    path: "/en-us/our-work",
    schemaType: "CollectionPage",
    metaTitle: "Our Work: Websites and SEO Projects for US Clients",
    metaDescription:
      "Websites, online stores and SEO projects we have worked on, and what we now do for US businesses: SEO, technical fixes, content and web design.",
    h1: "Our Work: Websites and SEO Projects",
    tagline: "Real projects we have built or worked on. Visit the live sites to see them.",
    intro:
      "These are websites, online stores and SEO projects we have worked on for clients in several countries. We only list real projects and do not publish numbers we cannot back up. If you want to hear more about a project like yours, just ask.",
    heroImage: "/img/portfolio-hero.webp",
    ctaLabel: "Talk about your project",
    sections: [
      { h2: "Which projects have we worked on?", bullets: workBullets(PROJECTS) },
      {
        h2: "What do we do for US businesses?",
        body: [
          "For US clients we offer [SEO for small businesses](/en-us/seo-services-for-small-business), [technical SEO](/en-us/technical-seo-services), [content writing](/en-us/seo-content-writing-services), [SaaS SEO](/en-us/saas-seo-consultant) and [web design](/en-us/small-business-web-design-services). We work remotely and report in plain English.",
        ],
      },
    ],
    faq: [
      { q: "Can I talk to a past client?", a: "Ask us and we will check whether a client in a similar field is happy to talk." },
      { q: "Why are some projects in Sweden?", a: "We started with Swedish clients and now also work with businesses in the US, the UK and Canada." },
    ],
    ...contactUs(
      "Talk about your project",
      "Email us what you need and a link to your current site, if you have one. We will reply within one business day.",
      "Project inquiry (US)",
    ),
  },
  {
    ...US,
    path: "/en-us/guides/seo-checklist",
    schemaType: "Article",
    metaTitle: "SEO Checklist for Small Business Websites",
    metaDescription:
      "A step-by-step SEO checklist for small business websites: setup, keyword research, on-page SEO, technical SEO, local SEO and monthly checks.",
    h1: "SEO Checklist for Small Business Websites",
    tagline: "Work through these checks in order to cover the basics most websites miss.",
    intro:
      "This checklist covers the SEO steps that matter most for a small business website, in the order we work through them with clients. Complete each section and Google will be able to crawl, understand and rank your site for the searches that bring customers.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO review",
    sections: [
      {
        h2: "What should you set up first?",
        bullets: [
          "Verify your site in Google Search Console and submit your XML sitemap.",
          "Set up Google Analytics 4 and track leads as key events.",
          "Make sure the site runs on HTTPS and only one version (www or non-www) loads.",
          "Create or claim your Google Business Profile if you serve local customers.",
        ],
      },
      {
        h2: "How do you pick keywords for each page?",
        bullets: [
          "List every service and every city or area you serve.",
          "Check US search volume and difficulty in a keyword tool.",
          "Search each keyword and note what kind of pages rank.",
          "Assign one main keyword to each page and never target the same keyword with two pages.",
        ],
      },
      {
        h2: "What does every page need?",
        table: {
          head: ["Element", "Check"],
          rows: [
            ["Title tag", "Main keyword near the start, about 60 characters or less"],
            ["Meta description", "A clear reason to click, about 155 characters or less"],
            ["H1", "One per page, describing the topic"],
            ["Headings", "Customer questions, each answered right below"],
            ["Images", "Compressed, with descriptive alt text"],
            ["Internal links", "To related services, and from the homepage"],
            ["Call to action", "Phone, form or email visible on every page"],
          ],
        },
      },
      {
        h2: "Which technical checks matter most?",
        bullets: [
          "Pages load fast on mobile and pass Core Web Vitals.",
          "No important page is blocked by robots.txt or noindex.",
          "Old URLs 301 redirect to the right new pages.",
          "No broken internal links or redirect chains.",
          "Structured data for your business, services and FAQs.",
        ],
        after: ["Not sure about these? A [technical SEO review](/en-us/technical-seo-services) will find and prioritize the issues."],
      },
      {
        h2: "What should you check for local SEO?",
        bullets: [
          "Your business name, address and phone are identical everywhere online.",
          "Your Google Business Profile has the right categories, services, hours and photos.",
          "You ask happy customers for reviews and respond to them.",
          "Each city page has real local information, not just a swapped city name.",
        ],
      },
      {
        h2: "What should you review every month?",
        bullets: [
          "Clicks, impressions and average position in Search Console.",
          "New pages that are not indexed yet.",
          "Pages with many impressions but a low CTR, to improve their titles.",
          "Leads from organic search in Google Analytics.",
        ],
      },
      {"h2": "How do you check your Google Business Profile?", "bullets": ["The primary category matches your main service.", "All services and service areas are listed.", "Opening hours, phone number and website link are correct.", "Real photos of your work, team and premises are uploaded.", "You ask happy customers for reviews and reply to every review.", "Name, address and phone match your website and main directories."]},
      {"h2": "How do you plan content after the basics?", "body": ["Once each service has its own page, list the questions customers ask before they buy: price, time, process, comparisons and problems. Answer each one either on the right service page or in a short guide that links back to it. Write the answer first, then the detail, so readers and AI search tools can use it."]},
      {"h2": "Which tools help with this checklist?", "table": {"head": ["Tool", "Use"], "rows": [["Google Search Console", "Indexing, clicks, impressions and errors"], ["Google Analytics 4", "Visitors and inquiries"], ["PageSpeed Insights", "Speed and Core Web Vitals"], ["Google Business Profile", "Local search and reviews"], ["Semrush or Ahrefs", "Keyword volumes and competitors"]]}},
    ],
    faq: [
      { q: "How long does this checklist take?", a: "A small site can finish setup and on-page checks in a few days. Content and local SEO are ongoing." },
      { q: "Do I need paid SEO tools?", a: "No. Search Console, Analytics and Business Profile are free. Paid tools help with keyword research." },
      { q: "Can you do this for me?", a: "Yes. Our small business SEO plans cover every item on this list." },
    ],
    ...contactUs(
      "Want us to check your site against this list?",
      "Email us your website address. We will reply within one business day with the three most important fixes.",
      "SEO checklist review (US)",
    ),
  },
  {
    ...US,
    path: "/en-us/guides/how-to-build-a-website-for-a-small-business",
    schemaType: "Article",
    metaTitle: "How to Build a Website for a Small Business: 8 Steps",
    metaDescription:
      "How to build a website for a small business in 8 steps: goals, domain, platform, pages, content, privacy and accessibility, SEO basics and launch.",
    h1: "How to Build a Website for a Small Business",
    tagline: "The eight steps that take a small business website from idea to launch.",
    intro:
      "Building a small business website is easier than ever, but a few early choices decide whether the site brings leads or just exists. This guide covers each step in order, with the rules to keep in mind in the US and the SEO basics to build in from the start.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Request a quote",
    sections: [
      {
        h2: "What are the steps to build a small business website?",
        ordered: true,
        body: ["Follow these eight steps:"],
        bullets: [
          "Decide what the site must do: calls, form leads, bookings or sales.",
          "Register a domain name in your own name, ideally a .com.",
          "Choose a platform: WordPress, Shopify, a site builder or custom code.",
          "Plan the pages: home, one page per service, about, contact and privacy policy.",
          "Write content around what your customers search for.",
          "Design mobile-first and keep the site fast.",
          "Add a privacy policy and follow accessibility basics.",
          "Launch, connect Google Search Console and confirm pages are indexed.",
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
            ["Contact", "Phone, email, form and address or service area"],
            ["Privacy policy", "What data you collect and how you use it"],
          ],
        },
      },
      {
        h2: "Which rules should a US business website follow?",
        bullets: [
          "A privacy policy that explains what personal data you collect and why. Several states, such as California, have their own privacy laws.",
          "Accessibility basics such as alt text, readable contrast and keyboard-friendly navigation.",
          "CAN-SPAM rules if you send marketing emails to your contacts.",
          "Clear prices and terms if you sell online.",
        ],
        after: ["This is general information, not legal advice. Check with a qualified adviser for your situation."],
      },
      {
        h2: "How do you make the website easy to find?",
        body: [
          "Pick one main keyword per page before writing, use it in the title and H1, answer the questions customers ask, and link service pages from the homepage. Our [SEO checklist](/en-us/guides/seo-checklist) lists every check in order.",
        ],
      },
      {
        h2: "What are the most common mistakes?",
        bullets: [
          "One page for all services instead of a page for each.",
          "Copied or keyword-stuffed text.",
          "No visible phone number or form on mobile.",
          "Heavy themes and too many plugins.",
          "Launching a redesign without redirects from old URLs.",
        ],
      },
      {"h2": "How much time does it take to build a small business website?", "body": ["Planning and content usually take longer than the build itself. A small service website with five to ten pages often takes a few weeks from first plan to launch when content is ready, and longer if text and photos still need to be written or taken. Online stores and sites with bookings or integrations take more time."]},
      {"h2": "What should you prepare before you start?", "bullets": ["A list of every service you want customers to find.", "The towns, cities or regions you serve.", "Real photos of your work, team or premises.", "Proof you can show: years in business, certifications, real reviews you have permission to use.", "A budget in USD for the build and for yearly costs such as domain and hosting.", "A decision on whether you need accessibility features beyond the basics for your customers."]},
      {"h2": "How do you keep the website working after launch?", "bullets": ["Update the platform, theme and plugins regularly, with backups.", "Check Search Console monthly for errors and pages that drop out of the index.", "Add new pages when you add services or areas.", "Refresh old pages with new photos, prices and answers.", "Test the contact form every month so no inquiry is lost."]},
    ],
    faq: [
      { q: "Should I build my business website myself?", a: "A site builder works for a very simple site. If the site must bring leads from Google, plan and build it with SEO in mind." },
      { q: "How long does it take?", a: "A small service website usually takes a few weeks, mostly spent on content." },
      { q: "Can you build it for me?", a: "Yes. That is exactly what our small business web design service covers." },
    ],
    ...contactUs(
      "Want us to build it for you?",
      "Email us what your business does and the pages you need. We will reply within one business day.",
      "Small business website (US)",
    ),
  },
  {
    ...US,
    path: "/en-us/seo-company-phoenix",
    serviceType: "Search engine optimization",
    metaTitle: "SEO Company for Phoenix Businesses",
    metaDescription:
      "SEO for Phoenix businesses: local SEO across the Valley, service and city pages, Google Business Profile, technical fixes and plain-English monthly reports.",
    h1: "SEO Company for Phoenix Businesses",
    tagline: "Remote SEO for Phoenix and Valley businesses that want more leads from local searches.",
    intro:
      "We help Phoenix businesses rank for the searches that bring jobs and appointments, from a contractor covering Mesa and Chandler to a clinic in Scottsdale. We do not have an office in Arizona; we work remotely, which lets us put the budget into the work itself. You get a clear plan, the work done for you and a short monthly report.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO review",
    bullets: [
      "Local SEO for Phoenix and Valley cities such as Scottsdale, Tempe, Mesa and Chandler.",
      "Service pages for searches like \"[your service] Phoenix\".",
      "Google Business Profile optimization for the local map pack.",
      "Technical SEO so every important page is crawled and indexed.",
      "Monthly reports focused on clicks and leads.",
    ],
    sections: [
      {
        h2: "Why is local SEO important in Phoenix?",
        body: [
          "Phoenix is one of the largest cities in the US, and the Valley is made up of many separate cities. Customers often search with their own city's name, such as Mesa, Gilbert or Glendale, instead of Phoenix. That creates openings for businesses with clear service pages and accurate city pages, even when bigger competitors dominate the main Phoenix searches.",
          "We look at demand for your service across Maricopa County, see which pages rank today and build the pages that can compete.",
        ],
      },
      {
        h2: "Which Valley cities do we cover?",
        body: [
          "We work with businesses across the Phoenix metro area, including Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria and Surprise. We only create city pages where you really work and can add useful local information.",
        ],
      },
      {
        h2: "What does SEO for a Phoenix business include?",
        table: {
          head: ["Work", "Why it matters"],
          rows: [
            ["Keyword research for Valley searches", "Find searches with buying intent and realistic competition"],
            ["Service and city pages", "Give every search a page that answers it"],
            ["Google Business Profile", "Show up in the local map pack"],
            ["Technical SEO", "Fast, indexable pages on mobile"],
            ["Reporting", "See what changed and what it brought"],
          ],
        },
      },
      {
        h2: "Do you work in other US cities?",
        body: [
          "Yes. We also work with businesses in [Nashville](/en-us/seo-agency-nashville) and across the US through our [SEO services for small business](/en-us/seo-services-for-small-business).",
        ],
      },
      {"h2": "Which Phoenix businesses do we work with?", "body": ["The Phoenix area has grown quickly, and so has demand for local services. Construction and home services, from roofing and remodeling to HVAC and pool care, are a big part of the local economy, alongside healthcare, tourism and resorts in Scottsdale, and a growing manufacturing and semiconductor sector in the north of the Valley.", "Most of our clients are smaller service businesses that compete with large regional companies for the same searches, and need to win on focus and relevance rather than budget."]},
      {"h2": "Which searches do we target for a Phoenix business?", "body": ["We start with searches that show someone is ready to hire:"], "bullets": ["Service plus city: for example \"roof repair Phoenix\" or \"dentist Scottsdale\".", "Service plus Valley city: \"AC repair Mesa\" or \"pool service Chandler\".", "Urgent searches such as \"emergency plumber Phoenix\".", "Near me searches, driven mainly by your Google Business Profile and reviews.", "Seasonal searches: cooling and pool searches, for example, rise in the hot months, so pages need to be ready before demand peaks."], "after": ["For every search we check who ranks today and whether your site can realistically compete."]},
      {"h2": "What makes a Valley city page worth having?", "body": ["Customers in Gilbert or Glendale want to know that you really work in their city: how fast you can get there, which jobs you do there most and whether you serve their neighborhood. A good city page answers those questions and shows real work. Pages that only swap the city name are treated as doorway pages and rarely rank, so we only create them where you have something useful to say."]},
      {"h2": "How does a remote SEO partnership work day to day?", "body": ["You get one point of contact, a shared plan and a short call when it helps. We do the research, writing and technical work, send every new page for your approval and publish it once you are happy. Between calls you can email at any time and we reply within one working day.", "Working remotely means there is no office cost in your quote. You pay for research, pages and fixes, priced in USD before anything starts."]},
      {"h2": "What should you look for when choosing an SEO partner?", "bullets": ["A plan built on keyword research for your own services and areas, not a generic package.", "Clear answers about who does the work and how you will see it.", "No promise of first place on Google, which nobody can honestly make.", "No bulk links or fake reviews, which can harm your site and your Google Business Profile.", "Monthly reporting from Google Search Console and Analytics, not screenshots of rankings alone.", "A notice period you can live with, not a long lock-in."]},
    ],
    faq: [
      { q: "Do you have an office in Phoenix?", a: "No. We work remotely with Phoenix businesses by email and video call." },
      { q: "How long does local SEO take in Phoenix?", a: "Profile and technical fixes can help within weeks. New pages usually take three to six months." },
      { q: "Can you help us show up in the map pack?", a: "Yes. We optimize your Google Business Profile, listings and review process." },
      { q: "How much does SEO cost for a Phoenix business?", a: "You get a written quote in USD after a free review." },
      {"q": "Do you work with businesses across Maricopa County?", "a": "Yes, including Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale and Peoria."},
      {"q": "What do you need from us to start?", "a": "Access to Search Console, Analytics and your Google Business Profile if you have them, plus the services and cities you want more work from."},
      {"q": "Will we approve the pages before they go live?", "a": "Yes. Every page is sent to you first."},
      {"q": "How do we measure results?", "a": "We track clicks and impressions in Search Console, leads in Analytics and calls from your Google Business Profile, month by month."},
    ],
    ...contactUs(
      "Get a free SEO review for your Phoenix business",
      "Email us your website and the Valley cities you serve. We will reply within one business day with the first fixes we would make.",
      "Free SEO review (Phoenix)",
    ),
  },
  {
    ...US,
    path: "/en-us/seo-agency-nashville",
    serviceType: "Search engine optimization",
    metaTitle: "SEO Agency for Nashville Businesses",
    metaDescription:
      "SEO for Nashville businesses: local SEO across Davidson County and Middle Tennessee, service pages, Google Business Profile, technical SEO and clear reports.",
    h1: "SEO Agency for Nashville Businesses",
    tagline: "SEO for Nashville companies that want to be found across the city and Middle Tennessee.",
    intro:
      "We help Nashville businesses rank for the searches that bring work, whether you are a contractor serving East Nashville, a clinic in Brentwood or a firm with clients across Middle Tennessee. We are not based in Nashville; we work remotely, with a written plan, the work done for you and a short monthly report in plain English.",
    heroImage: "/img/seo-dashboard.webp",
    ctaLabel: "Get a free SEO review",
    bullets: [
      "Local SEO for Nashville and nearby cities such as Franklin, Brentwood and Murfreesboro.",
      "Service pages for searches like \"[your service] Nashville\".",
      "Google Business Profile and consistent listings.",
      "Technical SEO on WordPress, Shopify and custom sites.",
      "Monthly reports with clicks, leads and next steps.",
    ],
    sections: [
      {
        h2: "How do Nashville customers search for services?",
        body: [
          "Nashville has grown fast, and many searches mention a neighborhood or a nearby city, such as East Nashville, The Gulch, Germantown, 12 South, Franklin or Hendersonville. Each one is a chance for a strong page or a complete Google Business Profile to beat bigger competitors with generic pages.",
          "We find the searches with real demand for your service, see who ranks today and plan the pages you need.",
        ],
      },
      {
        h2: "Which areas around Nashville do we cover?",
        body: [
          "We work with businesses across Davidson County and Middle Tennessee, including Franklin, Brentwood, Murfreesboro, Hendersonville, Mount Juliet and Smyrna. We only create area pages where you really work.",
        ],
      },
      {
        h2: "What is included?",
        table: {
          head: ["Work", "What you get"],
          rows: [
            ["Keyword research", "A list of Nashville searches worth targeting"],
            ["Page plan and writing", "Service and area pages that match those searches"],
            ["Local SEO", "A complete Google Business Profile and consistent listings"],
            ["Technical fixes", "Fast pages that Google can crawl and index"],
            ["Reporting", "A short monthly summary in plain English"],
          ],
        },
      },
      {
        h2: "Do you also build websites in Nashville?",
        body: [
          "Yes. If your site needs a rebuild, see our [web design for Nashville businesses](/en-us/web-design-nashville). We also work with businesses in [Phoenix](/en-us/seo-company-phoenix).",
        ],
      },
      {"h2": "Which Nashville businesses do we work with?", "body": ["Nashville is known for music and entertainment, but healthcare is one of its largest industries, and tourism, hospitality and construction have grown with the city. Around them are thousands of smaller businesses that depend on local searches: contractors, clinics, salons, real estate teams, accountants and law firms.", "We mostly help those smaller companies get steady leads from Google without a large marketing budget."]},
      {"h2": "Which searches do we target for a Nashville business?", "body": ["We focus on searches with buying intent:"], "bullets": ["Service plus city: \"roofing company Nashville\" or \"family dentist Nashville\".", "Service plus neighborhood or nearby city: \"plumber East Nashville\" or \"chiropractor Franklin\".", "Urgent searches such as \"emergency HVAC Nashville\".", "Near me searches, which depend on your Google Business Profile and reviews.", "Questions people ask before they hire, answered on your service pages."], "after": ["For each search we check the live results and whether your site can compete."]},
      {"h2": "How do you handle fast-growing areas around Nashville?", "body": ["Many new customers in Middle Tennessee live in suburbs that have grown quickly, such as Spring Hill, Mount Juliet or Nolensville. If you serve those areas, we check whether people search there for your service and, if they do, build a page that is genuinely useful for them. If demand is too small for its own page, we mention the area on the right service page instead."]},
      {"h2": "How does a remote SEO partnership work day to day?", "body": ["You get one point of contact, a shared plan and a short call when it helps. We do the research, writing and technical work, send every new page for your approval and publish it once you are happy. Between calls you can email at any time and we reply within one working day.", "Working remotely means there is no office cost in your quote. You pay for research, pages and fixes, priced in USD before anything starts."]},
      {"h2": "What should you look for when choosing an SEO partner?", "bullets": ["A plan built on keyword research for your own services and areas, not a generic package.", "Clear answers about who does the work and how you will see it.", "No promise of first place on Google, which nobody can honestly make.", "No bulk links or fake reviews, which can harm your site and your Google Business Profile.", "Monthly reporting from Google Search Console and Analytics, not screenshots of rankings alone.", "A notice period you can live with, not a long lock-in."]},
    ],
    faq: [
      { q: "Do you have an office in Nashville?", a: "No. We work remotely with Nashville businesses by email and video call." },
      { q: "Can you help us rank in Franklin or Murfreesboro too?", a: "Yes, if you serve customers there, with pages that have real local content." },
      { q: "How soon will we see results?", a: "Technical and profile fixes can help within weeks; new pages usually take three to six months." },
      { q: "How much does SEO cost in Nashville?", a: "You get a written quote in USD after a free review." },
      {"q": "Do you work in Williamson and Rutherford County?", "a": "Yes, including Franklin, Brentwood, Murfreesboro and Smyrna."},
      {"q": "What do you need from us to start?", "a": "Your website, access to Search Console and Google Business Profile if you have them, and the services and areas you want more work from."},
      {"q": "Do you also build websites?", "a": "Yes. See our web design page for Nashville businesses."},
      {"q": "How do we measure results?", "a": "We track clicks, impressions, leads and Google Business Profile calls, and compare them month by month."},
    ],
    ...contactUs(
      "Get a free SEO review for your Nashville business",
      "Email us your website and the areas you serve. We will reply within one business day.",
      "Free SEO review (Nashville)",
    ),
  },
  {
    ...US,
    path: "/en-us/web-design-nashville",
    serviceType: "Website design",
    metaTitle: "Web Design for Nashville Businesses",
    metaDescription:
      "Web design for Nashville businesses: fast, mobile-first websites on WordPress, Shopify or custom code, built for Nashville and Middle Tennessee searches.",
    h1: "Web Design for Nashville Businesses",
    tagline: "Websites for Nashville companies, designed to bring leads and built to rank.",
    intro:
      "We design and build websites for businesses across Nashville and Middle Tennessee, from a contractor in Murfreesboro to a studio in Germantown. We work remotely, without a local office, and every site is fast, mobile-first and set up for SEO from the first page, so it can rank for the local searches your customers make.",
    heroImage: "/img/web-dev-workspace.webp",
    ctaLabel: "Request a quote",
    bullets: [
      "Custom websites on WordPress with Elementor, Shopify or code.",
      "Service and area pages planned around Nashville searches.",
      "Mobile-first design that passes Core Web Vitals.",
      "SEO basics, schema and redirects included.",
      "Online stores for businesses that sell products.",
    ],
    sections: [
      {
        h2: "What makes a good website for a Nashville business?",
        body: [
          "Nashville is a competitive market for most services, so a website must explain quickly what you do, where you work and how to reach you. The best small business sites have one clear page per service, simple contact options on mobile and answers to the questions customers ask before they call.",
          "We plan those pages around searches in Nashville and nearby cities, so the site is ready to rank at launch.",
        ],
      },
      {
        h2: "Which areas do we work with?",
        body: [
          "We build websites for businesses across Davidson County, Williamson County and Rutherford County, including Franklin, Brentwood, Murfreesboro, Hendersonville and Mount Juliet.",
        ],
      },
      {
        h2: "How does a website project work?",
        ordered: true,
        body: ["Every project follows these steps:"],
        bullets: [
          "A call or email about your business and goals.",
          "A page plan and a fixed written quote in USD.",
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
        after: ["See our [small business web design services](/en-us/small-business-web-design-services) for more detail, or [SEO for Nashville businesses](/en-us/seo-agency-nashville)."],
      },
      {"h2": "Which Nashville businesses do we build websites for?", "body": ["We build for small and medium businesses across Middle Tennessee: contractors, clinics, studios, restaurants, real estate teams and professional firms. Most need a website that explains their services clearly, works well on a phone and brings calls and form leads, rather than a large custom platform."]},
      {"h2": "What does every website we build include?", "bullets": ["A page plan based on what customers search for in Nashville and nearby cities.", "One page per main service, each with its own title, headings and call to action.", "Fast loading on mobile, tested against Core Web Vitals.", "Contact forms and click-to-call phone numbers.", "Structured data for your business and services.", "A privacy policy and accessibility basics.", "Google Search Console and Analytics set up at launch."]},
      {"h2": "Can you redesign our site without losing rankings?", "body": ["Yes. Before the new site is built we list every page with traffic or links, keep or improve the content that ranks and plan a 301 redirect for every old URL. After launch we watch Search Console until the new pages have taken over."]},
      {"h2": "What content do you need from us?", "body": ["Usually only what you already know best: the services you offer, the areas you cover, how customers reach you and a few photos of real work. We turn that into page copy, ask questions where something is missing and send everything for approval before launch. If you already have text, we edit it for clarity and search."]},
      {"h2": "What happens after the website goes live?", "body": ["We connect Google Search Console and Analytics, submit the sitemap and check that every page is indexed. For the first weeks we watch for errors and fix anything that shows up. You can then update the site yourself, order small changes as needed or continue with SEO to grow traffic. The domain, hosting and site are in your name, and the privacy policy is written for the states you serve."]},
    ],
    faq: [
      { q: "Do you have an office in Nashville?", a: "No. We work remotely with Nashville businesses by email and video call." },
      { q: "How long does a website take?", a: "A small service website usually takes a few weeks once content is ready." },
      { q: "Is the website built for SEO?", a: "Yes. Keywords, structure, speed, schema and redirects are part of every build." },
      { q: "How much does a website cost?", a: "You get a fixed written quote in USD before work starts." },
      {"q": "Do you work with businesses in Franklin and Murfreesboro?", "a": "Yes, and across Middle Tennessee."},
      {"q": "Do you write the content?", "a": "We can write or edit it for SEO, or use your own text."},
      {"q": "Can I update the site myself?", "a": "Yes, on WordPress and Shopify. We show you how."},
    ],
    ...contactUs(
      "Request a website quote",
      "Email us what your business does and the pages you need. We will reply within one business day.",
      "Website quote (Nashville)",
    ),
  },
];
