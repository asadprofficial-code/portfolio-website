// Skapar route-filer för engelska artiklar som är publicerade (liveFrom <= datumet) och tar bort dem som inte är det.
// Rör bara mappar för artiklar i src/data/enArticles.js. Användning: node scripts/article-routes.mjs 2027-01-10
import { readFileSync, writeFileSync, mkdirSync, rmSync, rmdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const date = process.argv[2] || new Date().toISOString().slice(0, 10);
const src = readFileSync(join(root, "src/data/enArticles.js"), "utf8");
const articles = JSON.parse(src.slice(src.indexOf("[", src.indexOf("EN_ARTICLES = "))).trim().replace(/;$/, ""));
for (const a of articles) {
  const dir = join(root, "src/app", a.path);
  if (!a.liveFrom || a.liveFrom <= date) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "page.jsx"), `import { getEnPage } from "@/data/en";
import EnServiceView, { enMetadata } from "@/components/EnServiceView";

const p = getEnPage("${a.path}");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnServiceView p={p} />;
}
`);
  } else if (existsSync(join(dir, "page.jsx"))) {
    rmSync(join(dir, "page.jsx"));
    rmdirSync(dir);
  }
}
console.log(`Artiklar ${date}: ${articles.filter((a) => !a.liveFrom || a.liveFrom <= date).length} av ${articles.length} publicerade`);
