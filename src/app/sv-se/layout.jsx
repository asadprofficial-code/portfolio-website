import { SITE, absoluteUrl } from "@/lib/site";

// Svenska sidor ligger i /sv-se. Standardvärden för titel, beskrivning och delning på svenska.
export const metadata = {
  title: {
    absolute: "Webbyrå och SEO-byrå för småföretag i hela Sverige | ASAD",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Webbyrå och SEO-byrå för småföretag i hela Sverige. Hemsidor som syns på Google, tydlig offert och direktkontakt med dem som gör jobbet.",
  openGraph: { type: "website", locale: "sv_SE", siteName: SITE.name, images: [absoluteUrl("/img/homepage-hero.webp")] },
};

export default function SwedishLayout({ children }) {
  return children;
}
