// Shared English guides (/en/guides/...), rendered by EnGuideView. Empty until service-based guides exist.
export const EN_GUIDES = [];

export const getEnGuide = (slug) => EN_GUIDES.find((g) => g.path.endsWith(`/${slug}`));
