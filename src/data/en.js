// English money pages, one folder per country. Written for each market:
// UK English (optimisation, GBP) for /en-gb/, Canadian English (optimization, colour, CAD) for /en-ca/.
export const EN_PAGES = [
  {
    path: "/en-gb/shopify-seo-expert",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    country: "United Kingdom",
    serviceType: "Shopify SEO",
    metaTitle: "Shopify SEO Expert and Consultant for UK Stores",
    metaDescription:
      "Shopify SEO expert for UK online shops: technical fixes, collection and product page optimisation and monthly reports. Written quote in GBP.",
    h1: "Shopify SEO Expert for UK Online Shops",
    tagline: "Hands-on Shopify SEO for UK brands that want more sales from Google without paying for every click.",
    intro:
      "We help UK online shops on Shopify get found on Google and in AI search. You work directly with the person doing the work: we audit your store, fix what holds it back, optimise your collection and product pages and report every month in plain English.",
    heroImage: "/img/shopify-dashboard.webp",
    ctaLabel: "Get a free Shopify SEO check",
    bullets: [
      "A Shopify SEO audit of your theme, apps, URLs, indexing and speed.",
      "Keyword research for UK searches, mapped to your collections and products.",
      "Collection and product page optimisation, written in UK English.",
      "Technical fixes in Shopify: duplicate URLs, structured data, redirects and robots.txt.",
      "A monthly report with clicks, rankings and revenue from organic search.",
    ],
    sections: [
      {
        h2: "What does a Shopify SEO expert do?",
        body: [
          "A Shopify SEO expert makes your store easier for Google to crawl, understand and rank, so that people searching for what you sell find your shop instead of a competitor's. That covers the technical set up of your theme and apps, the structure of your collections and the content on every page that should rank.",
          "Unlike a general SEO agency, a Shopify specialist knows where the platform helps and where it gets in the way. Many of the problems we fix on Shopify stores come from the theme, from apps or from how the platform builds its URLs, not from the content itself.",
        ],
      },
      {
        h2: "Why is SEO on Shopify different from other platforms?",
        body: ["Shopify handles a lot for you, but a few things work differently from WordPress or a custom site:"],
        bullets: [
          "URLs always include /products/, /collections/, /pages/ or /blogs/, and the prefixes cannot be removed.",
          "Products can be reached through collection paths as well as their own URL, so internal links need to point to the canonical product URL.",
          "Variants can create extra URLs with parameters, which need the right canonical tags.",
          "Every app can add scripts that slow the store down, even after the app is uninstalled.",
          "The sitemap is generated automatically, and robots.txt can only be changed through the robots.txt.liquid template.",
          "Structured data for products comes from the theme, and it is often incomplete or missing reviews and availability.",
        ],
      },
      {
        h2: "What do we check in a Shopify SEO audit?",
        body: ["Every project starts with an audit, so that the work goes where it makes the most difference:"],
        ordered: true,
        bullets: [
          "Indexing in Google Search Console: which pages Google has found and which it ignores.",
          "Speed and Core Web Vitals on mobile, including the scripts added by apps.",
          "Duplicate URLs from collections, variants, tags and filters.",
          "Titles, meta descriptions, headings and image alt text across collections and products.",
          "Product structured data: price, currency, availability and reviews.",
          "Internal links between collections, products and blog posts.",
          "The keywords you rank for today compared with the ones UK shoppers use.",
        ],
        after: ["You get a prioritised list of fixes, sorted by impact and effort, and we can carry them out or hand them to your developer."],
      },
      {
        h2: "How do we optimise collection and product pages?",
        body: [
          "Collection pages usually win the most valuable searches, such as \"women's running shoes\" or \"organic coffee beans\". We give each collection one clear keyword, a short introduction that answers what the shopper is looking for and filters that do not create thousands of thin pages.",
          "On product pages we rewrite manufacturer descriptions into your own words, add the details UK shoppers look for, such as sizes, materials, delivery and returns, and make sure the price and stock status can show in Google's results.",
        ],
      },
      {
        h2: "How do you rank for UK searches with a Shopify store?",
        body: ["Google shows UK shoppers stores that look and work like UK stores. We make sure yours sends the right signals:"],
        bullets: [
          "UK English spelling and wording on every page that should rank in the UK.",
          "Prices in GBP, including VAT, as UK shoppers expect to see them.",
          "Clear UK delivery times, costs and returns on product and policy pages.",
          "Shopify Markets set up correctly if you also sell abroad, with the right language and country tags.",
          "Product data in Google Merchant Center, so products can appear in free listings on Google Shopping.",
        ],
      },
      {
        h2: "Shopify SEO expert, consultant or agency: which do you need?",
        table: {
          head: ["", "SEO expert or consultant", "Larger agency"],
          rows: [
            ["Who does the work", "The person you speak to", "Often a team behind an account manager"],
            ["Best for", "Small and growing Shopify stores", "Large stores with big budgets and many channels"],
            ["Speed of changes", "Fast, few hand offs", "Slower, more process"],
            ["Reporting", "Direct, in plain English", "Formal reports and meetings"],
          ],
        },
        body: ["Both can work well. The right choice depends on the size of your store and how much you want to be involved:"],
      },
      {
        h2: "How much does a Shopify SEO expert cost?",
        body: [
          "The price depends on the size of your store, how much technical work is needed and how competitive your products are. Most projects start with a fixed price audit and then continue as a monthly retainer for fixes, content and reporting.",
          "After a short video call you get a written quote in GBP with what is included and what it costs. There is no long contract, and you never pay for work you have not approved.",
        ],
      },
      {
        h2: "How long does Shopify SEO take to work?",
        body: [
          "Technical fixes can show results within a few weeks, once Google has crawled the pages again. New and improved collection pages usually take a few months to reach their position, and longer in very competitive markets.",
          "We measure from the first day in Google Search Console and Google Analytics, so you can follow the progress yourself.",
        ],
      },
      {
        h2: "How do we work with UK clients?",
        body: [
          "We work remotely with video calls and written updates, and reply within one working day. You keep ownership of your Shopify store, your Google accounts and all data. We only ask for the access the work needs, and we handle any customer data in line with UK GDPR.",
          "Selling in Sweden as well? We also run a [Swedish e-commerce service](/tjanster/e-handel).",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "A 30 minute video call about your store, products and goals.",
      "A Shopify SEO audit with a prioritised list of fixes and a written quote in GBP.",
      "We start with the fixes that make the biggest difference and report every month.",
    ],
    faq: [
      { q: "What is a Shopify SEO expert?", a: "A specialist who improves how a Shopify store ranks on Google, covering the theme, apps, URLs, collections, products and content." },
      { q: "Is Shopify good for SEO?", a: "Yes. Shopify handles hosting, speed basics and sitemaps well. Most ranking problems come from themes, apps, duplicate URLs and thin collection pages, which can all be fixed." },
      { q: "Do you work with UK businesses?", a: "Yes. We write in UK English, quote in GBP and optimise your store for searches in the United Kingdom." },
      { q: "How much does Shopify SEO cost in the UK?", a: "It depends on the size of the store and the work needed. You get a written quote in GBP after a short call, starting with a fixed price audit." },
      { q: "Do I need a Shopify SEO expert or an agency?", a: "An expert suits small and growing stores that want to work directly with the person doing the work. A larger agency suits big stores with many channels." },
      { q: "Can you fix duplicate content on Shopify?", a: "Yes. We fix internal links to collection product paths, variant parameters and tag pages so that Google indexes the right URLs." },
      { q: "Will you need access to my Shopify admin?", a: "Yes, staff access with only the permissions the work needs, plus read access to Google Search Console and Google Analytics. You can remove it at any time." },
      { q: "How long before I see results?", a: "Technical fixes can show within weeks. Content and collection improvements usually take a few months." },
      { q: "Can you guarantee first place on Google?", a: "No one can honestly promise that. We promise clear work, honest reporting and changes based on what the data shows." },
    ],
    contactTitle: "Get a free Shopify SEO check",
    contactLead: "Email us your store URL and the products you most want to rank for. We will look at your store and reply within one working day with the most important fixes. It is free and there is no commitment.",
    mailSubject: "Free Shopify SEO check (UK)",
  },
  {
    path: "/en-ca/shopify-seo-services",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    country: "Canada",
    serviceType: "Shopify SEO",
    metaTitle: "Shopify SEO Services for Canadian Online Stores",
    metaDescription:
      "Shopify SEO services for Canadian online stores: audit, technical fixes, collection and product optimization, English and French pages. Quote in CAD.",
    h1: "Shopify SEO Services in Canada",
    tagline: "Shopify SEO for Canadian stores that want to rank on Google.ca and sell coast to coast.",
    intro:
      "We help Canadian Shopify stores get more customers from Google and AI search. We audit your store, fix the technical issues, optimize your collections and products for Canadian searches and report every month. You work directly with the person doing the work.",
    heroImage: "/img/ecommerce-dashboard.webp",
    ctaLabel: "Get a free Shopify SEO check",
    bullets: [
      "A full Shopify SEO audit: theme, apps, indexing, duplicate URLs and speed.",
      "Keyword research for Canadian searches, mapped to collections and products.",
      "Collection and product page optimization in Canadian English.",
      "Help with English and French pages if you sell in Quebec.",
      "A monthly report with clicks, rankings and revenue from organic search.",
    ],
    sections: [
      {
        h2: "What are Shopify SEO services?",
        body: [
          "Shopify SEO services are the work that helps a Shopify store rank higher in Google's organic results: technical fixes, keyword research, better collection and product pages, internal links and reporting. The goal is more customers who find your store when they search for what you sell.",
          "Shopify takes care of hosting and many basics, but it does not choose your keywords, write your collection pages or fix the problems that themes and apps create. That is where most of the gains are.",
        ],
      },
      {
        h2: "What is included in our Shopify SEO services?",
        body: ["Every plan is built from the same parts, weighted to what your store needs most:"],
        ordered: true,
        bullets: [
          "Audit: indexing in Google Search Console, speed, Core Web Vitals and duplicate URLs.",
          "Keyword research: what Canadian shoppers search for, and which collections and products should rank.",
          "Technical SEO: canonical tags, redirects, robots.txt.liquid, structured data and app clean up.",
          "Content: collection introductions, product descriptions in your own words and blog posts that answer buyer questions.",
          "Internal links between collections, products and articles.",
          "Monthly reporting on clicks, rankings and organic revenue.",
        ],
      },
      {
        h2: "Why does Shopify need its own SEO approach?",
        body: ["A few things on Shopify work differently from other platforms:"],
        bullets: [
          "URLs always include /products/, /collections/, /pages/ or /blogs/.",
          "Products can be reached through collection paths, so internal links need to use the canonical product URL.",
          "Variants and filters can create many extra URLs that waste Google's attention.",
          "Apps add scripts that slow the store, and some stay after the app is removed.",
          "Product structured data comes from the theme and is often incomplete.",
        ],
        after: ["We know where to look for these issues, so the audit finds them quickly and the fixes go where they matter."],
      },
      {
        h2: "How do you rank on Google.ca with a Shopify store?",
        body: ["Canadian shoppers expect a store that feels Canadian. We make sure yours sends the right signals to them and to Google:"],
        bullets: [
          "Canadian English spelling and wording, such as colour and favourite, on pages that should rank in Canada.",
          "Prices in CAD, with GST, HST or PST handled clearly at checkout.",
          "Shipping times, costs and carriers for Canadian addresses on product and policy pages.",
          "Shopify Markets set up correctly if you also sell to the United States, so Canadian and American shoppers see the right version.",
          "Product data in Google Merchant Center for free listings on Google Shopping in Canada.",
        ],
      },
      {
        h2: "Do you need English and French pages for Quebec?",
        body: [
          "If you sell to customers in Quebec, French pages help you rank for French searches and serve those customers in their language. Quebec's Charter of the French Language also generally requires French on commercial websites aimed at customers there, so check with a legal adviser what applies to your business.",
          "On Shopify, French versions can be added with Shopify Markets and the Translate and Adapt app. We make sure each language has its own URLs and the right language tags, so Google shows English shoppers the English page and French shoppers the French one.",
        ],
      },
      {
        h2: "Should you hire a Shopify SEO agency or a freelancer?",
        body: [
          "A large agency suits stores with big budgets that need many channels managed together. A specialist or freelancer suits small and growing stores that want to work directly with the person doing the work and see changes made quickly.",
          "We work like a specialist: one point of contact, clear priorities and reports you can read in a few minutes.",
        ],
      },
      {
        h2: "How much do Shopify SEO services cost in Canada?",
        body: [
          "The cost depends on the number of products and collections, how much technical work your theme and apps need and how competitive your market is. Most stores start with a fixed price audit and continue with a monthly plan.",
          "After a short video call you get a written quote in CAD with what is included. There is no long contract, and you only pay for work you have approved.",
        ],
      },
      {
        h2: "How long do Shopify SEO services take to show results?",
        body: [
          "Technical fixes can show results within a few weeks, once Google crawls your pages again. New collection pages and content usually take a few months to reach their position.",
          "We track everything in Google Search Console and Google Analytics from day one, so you can see what changes and why.",
        ],
      },
      {
        h2: "How do we work with Canadian stores?",
        body: [
          "We work remotely with video calls and written updates, and reply within one working day. You keep ownership of your Shopify store, your Google accounts and your data, and we only ask for the access the work needs.",
          "Also selling in the UK? See our [Shopify SEO expert service for UK stores](/en-gb/shopify-seo-expert).",
        ],
      },
    ],
    stepsTitle: "How do we get started?",
    steps: [
      "A 30 minute video call about your store, products and goals.",
      "A Shopify SEO audit with a prioritized list of fixes and a written quote in CAD.",
      "We start with the fixes that make the biggest difference and report every month.",
    ],
    faq: [
      { q: "What do Shopify SEO services include?", a: "An audit, keyword research, technical fixes, collection and product optimization, internal links and monthly reporting." },
      { q: "Do you work with Canadian Shopify stores?", a: "Yes. We write in Canadian English, quote in CAD and optimize your store for searches on Google.ca." },
      { q: "How much do Shopify SEO services cost in Canada?", a: "It depends on the size of the store and the work needed. You get a written quote in CAD after a short call, usually starting with a fixed price audit." },
      { q: "Can you help with French pages for Quebec?", a: "Yes. We set up French versions with their own URLs and language tags, so French searches find the French page." },
      { q: "Is Shopify good for SEO?", a: "Yes. Shopify handles hosting, sitemaps and many basics well. Most ranking problems come from themes, apps, duplicate URLs and thin collection pages." },
      { q: "Do you also optimize for the United States?", a: "Yes, if you sell there. With Shopify Markets, Canadian and American shoppers can see their own prices and pages, which we set up so Google shows the right one." },
      { q: "Will you need access to my Shopify admin?", a: "Yes, staff access with only the permissions the work needs, plus read access to Google Search Console and Google Analytics." },
      { q: "How long before I see results?", a: "Technical fixes can show within weeks. Content and collection improvements usually take a few months." },
      { q: "Can you guarantee first place on Google?", a: "No one can honestly promise that. We promise clear work, honest reporting and decisions based on data." },
    ],
    contactTitle: "Get a free Shopify SEO check",
    contactLead: "Email us your store URL and the products you most want to rank for. We will look at your store and reply within one working day with the most important fixes. It is free and there is no commitment.",
    mailSubject: "Free Shopify SEO check (Canada)",
  },
];

export const getEnPage = (path) => EN_PAGES.find((p) => p.path === path);
