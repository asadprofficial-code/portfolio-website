// Shared English guides for the UK, US and Canada (hreflang "en" and x-default). US spelling.
export const EN_GUIDES = [
  {
    path: "/en/guides/shopify-seo-checklist",
    metaTitle: "Shopify SEO Checklist: 30 Steps for Your Store",
    metaDescription:
      "A Shopify SEO checklist with 30 practical steps: setup, technical fixes, collections, products, content, links and international stores.",
    h1: "Shopify SEO checklist",
    tagline: "30 steps you can work through yourself, in the order that usually brings the biggest gains.",
    published: "2026-12-23",
    heroImage: "/img/shopify-dashboard.webp",
    answer:
      "A good Shopify SEO checklist starts with setup (Google Search Console, sitemap, analytics), then fixes technical issues (speed, apps, duplicate URLs, structured data), then improves collections and products, and ends with content, links and regular checks. The 30 steps below follow that order.",
    sections: [
      {
        h2: "How do you set up a Shopify store for SEO?",
        ordered: true,
        body: ["Do these first, because every later step depends on them:"],
        bullets: [
          "Remove the store password so Google can crawl the site.",
          "Set your custom domain as the primary domain, so every other address redirects to it.",
          "Verify the store in Google Search Console with a domain property.",
          "Submit /sitemap.xml in Search Console. Shopify creates and updates it automatically.",
          "Connect Google Analytics 4 and check that purchases are recorded.",
          "Connect Google Merchant Center so products can appear in free Shopping listings.",
        ],
      },
      {
        h2: "Which technical SEO fixes does Shopify need?",
        ordered: true,
        body: ["These fixes solve the problems that hold most Shopify stores back:"],
        bullets: [
          "Test speed and Core Web Vitals in PageSpeed Insights, on mobile first.",
          "Remove apps you no longer use, and check the theme code for scripts they left behind.",
          "Make sure collection grids link to /products/handle, not /collections/name/products/handle.",
          "Check that variant URLs with ?variant= point their canonical tag to the main product URL.",
          "Use robots.txt.liquid only where needed, for example to stop crawling of endless filter combinations.",
          "Check product structured data: name, price, currency, availability and reviews.",
          "Fix 404 errors in Search Console with URL redirects in the Shopify admin.",
          "Compress images and serve modern formats; most Shopify themes do this if you upload large originals.",
        ],
      },
      {
        h2: "How do you optimize Shopify collection pages?",
        ordered: true,
        body: ["Collections usually target the most valuable searches, so give them the most attention:"],
        bullets: [
          "Give each collection one main keyword, based on what shoppers actually search for.",
          "Write a page title of up to about 60 characters with the keyword near the start.",
          "Write a meta description that says what the collection offers and why to click.",
          "Add a short introduction that answers what the shopper is looking for.",
          "Keep the URL handle short and descriptive, and set a redirect if you change it.",
          "Link related collections to each other and from your main navigation.",
        ],
      },
      {
        h2: "How do you optimize Shopify product pages?",
        ordered: true,
        body: ["Product pages win long, specific searches and convert the visits you get:"],
        bullets: [
          "Write your own product descriptions instead of the manufacturer's text.",
          "Write clear product titles with brand, product type and the key attribute.",
          "Add alt text to every product image that describes what it shows.",
          "Show reviews on the page and in structured data.",
          "Add size, material, shipping and returns details that buyers look for.",
        ],
        after: ["For titles in detail, read our guide to [Shopify product title SEO](/en/guides/shopify-product-title-seo)."],
      },
      {
        h2: "How do content and links help a Shopify store rank?",
        ordered: true,
        body: ["Once the store itself is in good shape, content and links bring it further:"],
        bullets: [
          "Publish buying guides and comparisons on the Shopify blog that link to collections.",
          "Add breadcrumbs and links between related products, collections and articles.",
          "Earn links from suppliers, partners, press and industry websites rather than buying them.",
        ],
      },
      {
        h2: "What should you check for international Shopify stores?",
        ordered: true,
        body: ["If you sell to more than one country:"],
        bullets: [
          "Set up Shopify Markets with a subfolder or domain per country and check the hreflang tags in the page source.",
        ],
        after: ["Each market should show local currency, shipping and spelling, so that it is genuinely useful in that country."],
      },
      {
        h2: "What should you check every month?",
        ordered: true,
        body: ["SEO is not a one-off job. Keep an eye on these:"],
        bullets: [
          "Search Console: pages not indexed, new 404 errors and changes in clicks.",
        ],
        after: ["That makes 30 steps. Work through them in order, and come back to the monthly check after every larger change to the store."],
      },
    ],
    faq: [
      { q: "Is Shopify good for SEO?", a: "Yes. Shopify handles hosting, SSL, sitemaps and many basics well. Most problems come from themes, apps, duplicate URLs and thin collection pages, and they can be fixed." },
      { q: "Does Shopify create a sitemap automatically?", a: "Yes. Shopify creates /sitemap.xml and updates it when you add or remove products, collections, pages and blog posts." },
      { q: "Can you edit robots.txt on Shopify?", a: "Yes, through the robots.txt.liquid template in the theme. Change it only when you have a clear reason, because mistakes can block important pages." },
      { q: "Why does Shopify create duplicate product URLs?", a: "Products can be reached through collection paths as well as their own URL. Shopify adds a canonical tag to the main URL, but internal links should also point there." },
      { q: "How long should a Shopify page title be?", a: "Aim for about 50 to 60 characters so it is not cut off in search results, with the main keyword near the start." },
      { q: "Do Shopify apps slow down a store?", a: "Many add scripts to every page. Remove apps you no longer use and check that their code is gone from the theme." },
      { q: "How long does Shopify SEO take?", a: "Technical fixes can show within weeks. New content and collection improvements usually take a few months." },
    ],
  },
  {
    path: "/en/guides/shopify-product-title-seo",
    metaTitle: "Shopify Product Title SEO: Titles That Rank and Sell",
    metaDescription:
      "How to write Shopify product titles for SEO: the difference between product title and page title, a simple formula, examples and mistakes to avoid.",
    h1: "How to write Shopify product titles for SEO",
    tagline: "A simple formula for product titles that help shoppers and search engines understand what you sell.",
    published: "2026-12-23",
    heroImage: "/img/ecommerce-dashboard.webp",
    answer:
      "A good Shopify product title names the brand, the product type and the most important attribute, such as material, size or model, in plain words shoppers search for. Keep the visible product title readable, and use the SEO page title field to add a short benefit or keyword if there is room, within about 60 characters.",
    sections: [
      {
        h2: "What is the difference between the product title and the SEO title?",
        body: [
          "In Shopify every product has two titles. The product title is the name shown on the product page, usually as the main heading, and in collection grids. The page title, edited under Search engine listing in the product admin, is the title tag that search engines show in their results.",
          "If you leave the page title empty, Shopify uses the product title. That works for many stores, but setting the page title separately lets you keep a short, clean name on the page and a slightly more descriptive title in search results.",
        ],
      },
      {
        h2: "What is a good formula for Shopify product titles?",
        body: ["For most stores this order works well:"],
        bullets: [
          "Brand, if shoppers search for it.",
          "Product type, in the words shoppers use.",
          "The key attribute that sets the product apart: material, size, model, color or use.",
          "Variant details only when the product page is about that one variant.",
        ],
        table: {
          head: ["Weak title", "Better title"],
          rows: [
            ["Aurora", "Aurora Merino Wool Beanie, Charcoal"],
            ["Best Running Shoe Ever!!!", "Trailrun 2 Women's Trail Running Shoe"],
            ["Coffee 1kg", "Single Origin Colombia Coffee Beans, 1 kg"],
          ],
        },
      },
      {
        h2: "How long should a Shopify product title be?",
        body: [
          "There is no fixed limit for the product title itself, but short titles are easier to read in collection grids and on mobile. For the SEO page title, aim for about 50 to 60 characters so search engines are less likely to cut it off.",
          "Product feeds for Google Merchant Center have their own limit of 150 characters. Many stores use a longer, more detailed title in the feed than on the product page.",
        ],
      },
      {
        h2: "Which keywords should go in a product title?",
        body: [
          "Use the words real shoppers type, not internal names or codes. Check Google's search suggestions, the queries in Google Search Console and the titles of the products that already rank for the search you want.",
          "Put the most important words first. One clear product type is better than several synonyms, which make the title hard to read and do not help the page rank.",
        ],
      },
      {
        h2: "What mistakes should you avoid in product titles?",
        bullets: [
          "Keyword stuffing, such as repeating the product type or adding long lists of synonyms.",
          "All capital letters and extra punctuation.",
          "Identical titles on different products, which make it hard for Google to tell them apart.",
          "Promotional words that will soon be out of date, such as sale or new.",
          "Changing the URL handle when you change the title without adding a redirect.",
        ],
        body: ["These mistakes make titles harder to read and can hurt click-through rates:"],
      },
      {
        h2: "How do you change many product titles at once?",
        body: [
          "For a few products, edit them in the product admin. For many, use the bulk editor in the Shopify admin or export products to a CSV file, edit the titles and import the file again. Test a small batch first and check the result on the store.",
          "When you change a product title, Shopify does not change the URL handle automatically for existing products. If you do change a handle, tick the option to create a redirect from the old address.",
        ],
      },
      {
        h2: "How do you know if new titles work?",
        body: [
          "Compare clicks, impressions and click-through rate in Google Search Console for the products you changed, over a few weeks before and after the change. A higher click-through rate at the same position is a good sign that the new title works better for shoppers.",
        ],
        after: ["For the rest of your store, work through our [Shopify SEO checklist](/en/guides/shopify-seo-checklist)."],
      },
    ],
    faq: [
      { q: "Does the product title affect Shopify SEO?", a: "Yes. The product title is usually the main heading of the page and the default page title, so it helps search engines and shoppers understand the product." },
      { q: "Where do I change the SEO title of a product in Shopify?", a: "In the product admin, under Search engine listing, edit the page title and meta description." },
      { q: "Should the brand name be in every product title?", a: "Include it when shoppers search for your brand or the brands you sell. For an unknown own brand, the product type matters more." },
      { q: "Should I include the color or size in the title?", a: "Only when it matters to shoppers or the page is about that one variant. Otherwise keep variants in the options." },
      { q: "Will changing product titles change my URLs?", a: "Not automatically for existing products. If you change a URL handle, create a redirect from the old address." },
      { q: "How long should a Shopify SEO title be?", a: "About 50 to 60 characters, with the most important words first." },
    ],
  },
];

export const getEnGuide = (slug) => EN_GUIDES.find((g) => g.path.endsWith(`/${slug}`));
