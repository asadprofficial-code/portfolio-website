import Script from "next/script";
// Typsnittet ligger på vår egen server (snabbare och inga anrop till Google Fonts – bättre för GDPR)
import "@fontsource-variable/inter";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import RevealOnScroll from "@/components/RevealOnScroll";
import Chrome from "@/components/Chrome";
import EnHeader from "@/components/EnHeader";
import EnFooter from "@/components/EnFooter";
import LangSetter from "@/components/LangSetter";
import { SITE, absoluteUrl } from "@/lib/site";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const viewport = { themeColor: "#081C2D" };

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Webbyrå och SEO-byrå för småföretag i hela Sverige | ASAD",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Webbyrå och SEO-byrå för småföretag i hela Sverige. Hemsidor som syns på Google, tydlig offert och direktkontakt med dem som gör jobbet.",
  applicationName: SITE.name,
  openGraph: { type: "website", locale: "sv_SE", siteName: SITE.name, images: [absoluteUrl("/img/homepage-hero.webp")] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
  // Google Search Console: sätt NEXT_PUBLIC_GSC_VERIFICATION till koden från "HTML-tagg"-metoden
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
};

const organizationSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.legalName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    email: SITE.email,
    description: "Webbyrå och SEO-byrå för småföretag i hela Sverige: SEO, hemsidor och webbutveckling.",
    sameAs: [SITE.linkedin, SITE.fiverr].filter(Boolean),
    areaServed: [
      { "@type": "Country", name: "Sverige" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
    ],
    knowsLanguage: ["sv", "en"],
    knowsAbout: ["Sökmotoroptimering (SEO)", "Answer engine optimization (AEO)", "Generative engine optimization (GEO)", "Lokal SEO", "Teknisk SEO", "Webbutveckling"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: absoluteUrl("/"),
    name: SITE.name,
    inLanguage: ["sv-SE", "en-GB", "en-US", "en-CA"],
    publisher: { "@id": `${SITE.url}/#organization` },
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body suppressHydrationWarning>
        {GA_ID && (
          <>
            <Script id="ga-consent" strategy="beforeInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});`}
            </Script>
            <Script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <Script id="google-analytics">{`gtag('js', new Date()); gtag('config', '${GA_ID}');`}</Script>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <LangSetter />
        <Chrome sv={<Header />} en={<EnHeader />} />
        <main>{children}</main>
        <Chrome sv={<Footer />} en={<EnFooter />} />
        <RevealOnScroll />
        {GA_ID && <CookieConsent />}
      </body>
    </html>
  );
}
