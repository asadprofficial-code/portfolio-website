import { hreflangFor } from "@/lib/i18n";
import HeroImage from "@/components/sections/HeroImage";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { VISIBLE_PROJECTS } from "@/data/projects";
import Img from "@/components/Img";
import ToolsStrip from "@/components/sections/ToolsStrip";
import ProjectsFilter from "@/components/sections/ProjectsFilter";
import TechTabs from "@/components/sections/TechTabs";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import StatsBand from "@/components/StatsBand";

// Startsidan följer Techknights startsida: ljus centrerad hero → partnerrad → "allt samlat" + 4 kort →
// 6 bildkort → SEO-text → siffror → 4 stora tjänstekort → tjänstelänkar → projekt med filter →
// tekniker med flikar → FAQ. (Kundcitat och blogg läggs till när det finns riktiga sådana.)

export const metadata = { alternates: { canonical: "/sv-se", languages: hreflangFor("/sv-se") } };

const ICON_PATHS = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4.35-4.35",
  chart: "M4 19h16M7 15l4-4 3 3 5-6",
  monitor: "M4 5h16v11H4zM9 20h6M12 16v4",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6 2.6-2.5Z",
};

function LineIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

const FEATURES = [
  { t: "SEO-analys", icon: "search", d: "Se vad som stoppar sajten och vad som ska göras först." },
  { t: "Löpande SEO", icon: "chart", d: "Sökord, teknik, texter och länkar, med rapport varje månad." },
  { t: "Ny hemsida", icon: "monitor", d: "Snabb, mobilanpassad och byggd för Google från start." },
  { t: "Underhåll", icon: "wrench", d: "Uppdateringar, säkerhetskopior och ändringar när ni behöver." },
];

const CARDS = [
  { t: "SEO-analys", d: "Teknik, innehåll, sökord och länkar granskas. Börja med en gratis SEO-check.", img: "/img/seo-dashboard.webp", href: "/sv-se/tjanster/seo-analys" },
  { t: "Teknisk SEO", d: "Laddtid, indexering, struktur och schema som gör sajten lätt för Google att förstå.", img: "/img/web-dev-workspace.webp", href: "/sv-se/tjanster/seo#teknisk-seo-det-har-ingar" },
  { t: "Lokal SEO", d: "Google Företagsprofil, omdömen och sidor för området där era kunder finns.", img: "/img/about-hero.webp", href: "/sv-se/tjanster/seo#lokal-seo-och-google-foretagsprofil" },
  { t: "Hemsida för företag", d: "En tydlig sajt som visar vad ni gör och gör det enkelt att ta kontakt.", img: "/img/homepage-hero.webp", href: "/sv-se/tjanster/webbdesign" },
  { t: "WordPress-hemsida", d: "En sajt ni kan uppdatera själva, med SEO-grunden på plats från början.", img: "/img/content-writing-workspace.webp", href: "/sv-se/tjanster/webbdesign#det-har-kan-vi-bygga-at-er" },
  { t: "Webbutik och utveckling", d: "Webbutiker i Shopify och WooCommerce och skräddarsydda sajter i Next.js och React.", img: "/img/shopify-dashboard.webp", href: "/sv-se/tjanster/webbdesign#plattform-wordpress-shopify-woocommerce-eller-next-js" },
];

const HOME_SECTIONS = [
  {
    h2: "Vad gör en webbyrå och SEO-byrå?",
    body: [
      "En webbyrå som också arbetar med SEO hjälper företag att få en hemsida som både ser bra ut och hittas i Google. Det handlar om två saker som hänger ihop: att bygga sajten rätt från början och att sedan arbeta löpande så att den klättrar i sökresultaten.",
      "För ett småföretag betyder det oftast färre leverantörer att hålla reda på. Samma team planerar sidorna, bygger dem och följer upp vilka sökord som ger besökare och förfrågningar.",
      "När webbyrån och SEO-byrån är två olika företag hamnar viktiga saker ofta mellan stolarna: webbyrån bygger en snygg sajt som är svår att ranka, och SEO-byrån kan inte ändra i koden. Hos oss sitter design, utveckling och sökmotoroptimering i samma team, så tekniska förbättringar blir gjorda direkt.",
    ],
  },
  {
    h2: "Våra tjänster",
    body: ["Vi hjälper till med allt från första analysen till en färdig sajt och löpande synlighet:"],
    table: {
      head: ["Tjänst", "Det här ingår"],
      rows: [
        ["SEO-byrå", "Sökordsanalys, teknisk SEO, AI-sök (AEO och GEO), innehåll, länkbygge, lokal SEO och månadsrapport"],
        ["SEO-analys", "Gratis SEO-check eller komplett analys med prioriterad åtgärdslista"],
        ["Hemsida och webbutveckling", "Hemsidor i WordPress, webbutiker i Shopify och WooCommerce, skräddarsydda sajter i Next.js och React, landningssidor och underhåll"],
      ],
    },
    after: ["Läs mer om vår [SEO-byrå](/sv-se/tjanster/seo), [hemsida för företag](/sv-se/tjanster/webbdesign) eller börja med en [gratis SEO-analys](/sv-se/tjanster/seo-analys)."],
  },
  {
    h2: "Varför behöver ett småföretag synas på Google?",
    body: [
      "När någon behöver en tjänst börjar de flesta med en sökning. Företagen som syns överst får klicken, och resten blir aldrig ens jämförda. En hemsida som inte rankar fungerar som ett visitkort i en låda.",
      "Med SEO kommer besökarna utan att ni betalar per klick. Det tar längre tid än annonser, men effekten finns kvar så länge sidorna håller måttet.",
    ],
  },
  {
    h2: "Hur går ett samarbete till?",
    ordered: true,
    body: ["Alla uppdrag börjar på samma sätt:"],
    bullets: [
      "Ett kort videomöte om er verksamhet, er sajt och era mål.",
      "En genomgång av sajten och de företag som syns före er i dag.",
      "Ett skriftligt förslag med vad som ingår, tidsplan och offert.",
      "Arbetet startar med det som ger störst effekt först.",
      "Uppföljning varje månad med en rapport på svenska.",
    ],
  },
  {
    h2: "Vad kostar SEO och en ny hemsida?",
    body: [
      "Priset beror på hur stor sajten är, vilka funktioner som behövs och hur hård konkurrensen är i er bransch. På den svenska marknaden brukar löpande SEO landa kring 3 000 till 15 000 kr per månad, medan en hemsida byggd av en byrå ofta hamnar i spannet 25 000 till 350 000 kr.",
      "Efter en kort genomgång får ni en skriftlig offert, så att ni vet kostnaden innan något arbete börjar.",
    ],
  },
  {
    h2: "Varför välja oss?",
    bullets: [
      "Ni pratar direkt med dem som gör jobbet, utan säljare emellan.",
      "Hemsida och SEO från samma team, utan glapp mellan leverantörer.",
      "Inga löften om förstaplatser, bara ett tydligt arbetssätt och ärliga rapporter.",
      "Svar inom en arbetsdag och möten via video, var ni än finns i Sverige.",
    ],
  },
];

const TECH = [
  { title: "Webb", items: ["WordPress", "Elementor", "Next.js", "React", "Tailwind", "HTML/CSS", "Figma"] },
  { title: "E-handel", items: ["Shopify", "WooCommerce", "WordPress", "Elementor", "Analytics 4", "PageSpeed"] },
  { title: "SEO och mätning", items: ["Search Console", "Analytics 4", "Semrush", "PageSpeed", "Lighthouse", "Next.js"] },
];

const FAQ = [
  { q: "Vad gör ni?", a: "Vi är en webbyrå och SEO-byrå för småföretag: SEO-analyser, löpande SEO, nya hemsidor, webbutiker i Shopify och WooCommerce, webbutveckling och underhåll." },
  { q: "Vad är en webbyrå?", a: "En webbyrå hjälper företag att planera, designa och bygga hemsidor och webbutiker. Många webbyråer, som vi, arbetar även med sökmotoroptimering så att sajten syns på Google." },
  { q: "Var finns ni?", a: `${SITE.location} Alla möten sker via video, och vi svarar på svenska och engelska.` },
  { q: "Vad kostar det?", a: "Det beror på omfattningen. Efter en kort genomgång får ni en skriftlig offert innan arbetet börjar." },
  { q: "Kan ni förbättra en hemsida som redan finns?", a: "Ja. Vi tar över och förbättrar befintliga hemsidor och webbutiker och börjar alltid med en genomgång av det som finns." },
  { q: "Hur lång tid tar SEO?", a: "Tekniska förbättringar kan märkas efter några veckor, nytt innehåll tar oftast några månader. Vi mäter från första dagen." },
  { q: "Hjälper ni oss att synas i AI-sök som ChatGPT?", a: "Ja. Med AEO (answer engine optimization) och GEO (generative engine optimization) skriver vi sidor med tydliga svar, lägger till strukturerad data och vanliga frågor, så att Google AI Overviews och ChatGPT lättare förstår och nämner er. Det bygger på vanlig SEO och ingår i våra SEO-uppdrag." },
  { q: "Arbetar ni med både SEO och hemsidor?", a: "Ja. Vi bygger hemsidor med SEO från start och kan sedan fortsätta med löpande SEO, så att ni bara har en leverantör." },
];

export default function HomePage() {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {/* 1. Hero med bild (samma mönster som alla länder) */}
      <HeroImage
        image="/img/homepage-hero.webp"
        title="Webbyrå och SEO-byrå för småföretag i hela Sverige"
        tagline="Ni pratar direkt med dem som gör jobbet."
        description="Vi bygger hemsidor och webbutiker som syns på Google och hjälper småföretag att få fler kunder med SEO. Ni får en skriftlig offert innan vi börjar."
        primary={{ href: "/sv-se/kontakta-oss", label: "Boka ett kort videomöte" }}
        secondary={{ href: "#tjanster", label: "Se våra tjänster" }}
      />

      {/* 2. Partnerrad → verktyg vi använder */}
      <ToolsStrip />

      {/* 3. Allt samlat + 4 kort */}
      <section className="bg-white py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">SEO + webb</p>
            <h2 className="h2 mt-3">Allt ni behöver för att synas, samlat på ett ställe.</h2>
            <p className="lead mt-4">Från en ny hemsida till löpande SEO, med samma kontaktperson hela vägen.</p>
            <Link href="/sv-se/tjanster" className="mt-6 inline-block font-bold text-brand">Alla tjänster →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.t} className="card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white"><LineIcon name={f.icon} /></span>
                <h3 className="mt-4 font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-ink-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sex bildkort */}
      <section id="tjanster" className="scroll-mt-20 bg-white pb-24">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <Link key={c.t} href={c.href} className="group overflow-hidden rounded-3xl border border-line bg-white transition-colors hover:border-brand">
              <div className="relative aspect-[16/10] bg-ink">
                <Img src={c.img} alt="" fill sizes="(min-width:1024px) 360px, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold">{c.t}</h3>
                <p className="mt-1 text-sm text-ink-muted">{c.d}</p>
                <span className="mt-3 inline-block text-sm font-bold text-brand">Läs mer →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. SEO-text */}
      <section className="bg-white pb-16">
        <div className="container-site mx-auto max-w-3xl">
          {HOME_SECTIONS.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
        </div>
      </section>

      {/* 6. Siffror (ljus, räknar upp) */}
      <StatsBand dark={false} />

      {/* 7. Stora tjänstekort */}
      <section className="bg-white py-24">
        <div className="container-site">
          <p className="eyebrow">Tjänster</p>
          <h3 className="h2 mt-3 max-w-2xl">Tjänster som täcker hela vägen till fler kunder</h3>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/sv-se/tjanster/${s.slug}`} className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-ink">
                <Img src={s.heroImage || s.image} alt="" fill sizes="(min-width:768px) 560px, 100vw" className="object-cover opacity-60 transition-opacity group-hover:opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 p-7">
                  <h3 className="text-2xl font-extrabold text-white">{s.h1}</h3>
                  <p className="mt-2 max-w-md text-white/75">{s.tagline}</p>
                  <span className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-brand">Läs mer</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Utforska alla tjänster (länklista) */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="container-site">
          <p className="eyebrow">Alla tjänster</p>
          <h3 className="h2 mt-3">Utforska alla våra tjänster</h3>
          <div className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {SERVICES.map((s) =>
              s.sections.slice(1, 10).map((sec) => (
                <Link key={sec.h2} href={`/sv-se/tjanster/${s.slug}#${sec.h2.toLowerCase().replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
                  className="flex items-center justify-between border-b border-line py-3 text-[15px] font-semibold hover:text-brand">
                  <span><span className="text-ink-muted">{s.name} · </span>{sec.h2}</span><span aria-hidden>›</span>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 9. Projekt med filter */}
      <section className="bg-white py-24">
        <div className="container-site">
          <p className="eyebrow">Referenser</p>
          <h2 className="h2 mt-3">Vilka projekt har vi arbetat med?</h2>
          <p className="lead mt-4 max-w-2xl">SEO för svenska företag och hemsidor och webbutiker åt kunder i flera länder.</p>
          <ProjectsFilter projects={VISIBLE_PROJECTS} />
        </div>
      </section>

      {/* 10. Tekniker med flikar */}
      <section className="bg-[#F5F7FA] py-24">
        <div className="container-site">
          <p className="eyebrow">Teknik</p>
          <h2 className="h2 mt-3">Vilka tekniker bygger och mäter vi med?</h2>
          <TechTabs groups={TECH} />
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="bg-white py-24">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2 text-center">Vanliga frågor om webbyrå och SEO</h2>
          <FaqList items={FAQ} title="" />
        </div>
      </section>
    </>
  );
}
