// Schemalagd publicering: en sida med liveFrom (YYYY-MM-DD) kommer med i bygget från det datumet.
// Datumet sätts av byggskriptet (NEXT_PUBLIC_BUILD_DATE, UTC) så att sidor, menyer och sitemap är överens.
const BUILD_DATE = process.env.NEXT_PUBLIC_BUILD_DATE || new Date().toISOString().slice(0, 10);

export const isLive = (item) => !item.liveFrom || item.liveFrom <= BUILD_DATE;
