// English money pages, one folder per country (/en-gb, /en-us, /en-ca), rendered by EnServiceView.
// Empty on purpose (23 Dec 2026): the Shopify SEO pages were taken down; service-based pages come next.
// Add a page here and a route file under src/app/{folder}/... to publish it.
export const EN_PAGES = [];

export const getEnPage = (path) => EN_PAGES.find((p) => p.path === path);
