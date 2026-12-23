import NextImage from "next/image";

// Lägger till basePath (t.ex. /portfolio-website på GitHub Pages) på lokala bilder.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Alt-text för bilder som annars skulle sakna beskrivning.
const ALT = {
  "/img/about-hero.webp": "Bärbar dator med ikoner för webb och statistik",
  "/img/content-writing-workspace.webp": "Arbetsplats för SEO-texter med bärbar dator och anteckningar",
  "/img/ecommerce-dashboard.webp": "Statistik över försäljning för en webbutik på en skärm",
  "/img/homepage-hero.webp": "Bärbar dator med webbsidor runt omkring",
  "/img/portfolio-hero.webp": "Bärbara datorer som visar webbdesign",
  "/img/seo-dashboard.webp": "SEO-översikt med trafik och placeringar på en skärm",
  "/img/services-hero.webp": "Skärmar som visar webbdesign och sidmallar",
  "/img/shopify-dashboard.webp": "Shopify-butik och försäljningsstatistik på en skärm",
  "/img/web-dev-workspace.webp": "Webbutvecklare som skriver kod på en bärbar dator",
};

export default function Img({ src, alt = "", ...rest }) {
  const full = typeof src === "string" && src.startsWith("/") ? `${BASE_PATH}${src}` : src;
  return <NextImage src={full} alt={alt || ALT[src] || ""} {...rest} />;
}
