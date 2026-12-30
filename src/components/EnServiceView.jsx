import { SITE, absoluteUrl } from "@/lib/site";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import { hreflangFor } from "@/lib/i18n";
import Img from "@/components/Img";
import Link from "next/link";
import ToolsStrip from "@/components/sections/ToolsStrip";
import Steps from "@/components/sections/Steps";
import ProjectsDark from "@/components/sections/ProjectsDark";
import SupportBand from "@/components/sections/SupportBand";
import CtaBand from "@/components/CtaBand";
import KeyFacts from "@/components/KeyFacts";
import { getEnPage } from "@/data/en";
import { marketFromPath } from "@/lib/i18n";

export function enMetadata(p) {
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(p.path), languages: hreflangFor(p.path) },
    openGraph: { type: "website", locale: p.ogLocale, title: p.metaTitle, description: p.metaDescription, images: [absoluteUrl(p.heroImage)] },
  };
}

// Engelsk tjänstesida: hero, punktlista, sektioner med frågor som rubriker, FAQ och kontakt.
export function enSchema(p) {
  const plans = (p.sections || []).flatMap((s) => s.plans || []);
  const main = p.schemaType
    ? { "@context": "https://schema.org", "@type": p.schemaType, name: p.h1, description: p.metaDescription, url: absoluteUrl(p.path), inLanguage: p.hreflang, about: { "@id": `${SITE.url}/#organization` }, ...(p.dateModified ? { dateModified: p.dateModified } : {}) }
    : null;
  return [
    main || {
      "@context": "https://schema.org",
      "@type": "Service",
      name: p.h1,
      serviceType: p.serviceType,
      description: p.metaDescription,
      url: absoluteUrl(p.path),
      inLanguage: p.hreflang,
      areaServed: p.country ? { "@type": "Country", name: p.country } : "Worldwide",
      provider: { "@id": `${SITE.url}/#organization` },
    },
    // Prisplaner (src/data/pricing.js) blir en OfferCatalog med pris per månad.
    plans.length > 0 && {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: p.h1,
      url: absoluteUrl(p.path),
      itemListElement: plans.map((pl) => ({
        "@type": "Offer",
        name: `${pl.name} (${pl.size})`,
        description: pl.fit,
        url: absoluteUrl(p.path),
        seller: { "@id": `${SITE.url}/#organization` },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: "USD",
          minPrice: pl.min,
          ...(pl.max > pl.min && !pl.price.includes("+") ? { maxPrice: pl.max } : {}),
          unitText: "MONTH",
        },
        itemOffered: { "@type": "Service", name: "SEO, AEO and GEO", serviceType: "Search engine optimization (SEO), answer engine optimization (AEO) and generative engine optimization (GEO)", provider: { "@id": `${SITE.url}/#organization` } },
      })),
    },
    p.faq?.length > 0 && {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: p.hreflang,
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ].filter(Boolean);
}

export default function EnServiceView({ p }) {
  // Om oss, Kontakt och liknande använder samma vy men annan schematyp och valfria delar.
  // A page can bring its own schema (AI search pages: WebPage, Service with offers, FAQPage, BreadcrumbList joined by @id).
  const schema = p.buildSchema ? p.buildSchema(p, { absoluteUrl, SITE }) : enSchema(p);
  // Samma mönster som de svenska sidorna: tjänstesidor får hela uppsättningen sektioner,
  // guider, priser och ordlista får kort hero och CTA-band, som den svenska GuideView.
  const isService = !p.schemaType;
  const isGuide = ["Article", "DefinedTermSet"].includes(p.schemaType) || p.path.endsWith("/pricing");
  const isCollection = p.schemaType === "CollectionPage";
  const isAbout = p.schemaType === "AboutPage";
  const m = marketFromPath(p.path) || {};
  const home = m.prefix || "";
  const related = (m.nav || []).filter((n) => n.href !== p.path).map((n) => ({ ...n, page: getEnPage(n.href) })).filter((n) => n.page).slice(0, 5);
  const stepItems = (p.steps || []).map((t) => ({ title: t }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage image={p.heroImage} title={p.h1} tagline={p.tagline} description={p.intro} tall={!isGuide}
        primary={{ href: "#contact", label: p.ctaLabel }} secondary={p.steps?.length ? { href: "#how-it-works", label: "How it works" } : undefined} />
      <section className="bg-white py-16">
        <div className="container-site mx-auto max-w-3xl">
          {p.profile && (
            <div className="flex flex-col gap-5 rounded-3xl bg-[#F5F7FA] p-6 sm:flex-row sm:items-center sm:p-8">
              <Img src={p.profile.image} alt={p.profile.name} width={128} height={128} className="h-32 w-32 shrink-0 rounded-full object-cover" />
              <div>
                <p className="text-2xl font-extrabold text-ink">{p.profile.name}</p>
                <p className="mt-1 font-semibold text-brand">{p.profile.role}</p>
                {p.profile.links?.length > 0 && (
                  <p className="mt-3 flex flex-wrap gap-4 text-sm font-bold">
                    {p.profile.links.map(([n, u]) => (
                      <a key={u} href={u} target="_blank" rel="me noopener noreferrer" className="text-brand underline underline-offset-2">{n}</a>
                    ))}
                  </p>
                )}
              </div>
            </div>
          )}
          <KeyFacts label="In short" answer={p.answer} facts={p.facts} updatedLabel="Last updated" updated={p.updated} dateTime={p.dateModified} />
          {p.bullets?.length > 0 && (
            <ul className="space-y-3 rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-ink"><span className="font-bold text-brand">✓</span>{b}</li>
              ))}
            </ul>
          )}
          {p.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          {p.team?.length > 0 && (
            <section id="team" className="mt-14 scroll-mt-24">
              <h2 className="h2">{p.teamTitle}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {p.team.map((t) => (
                  <div key={t.name} className="rounded-3xl bg-[#F5F7FA] p-6">
                    <Img src={t.image} alt={t.name} width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
                    <p className="mt-4 text-lg font-bold">{t.href ? <Link href={t.href} className="hover:text-brand hover:underline">{t.name}</Link> : t.name}</p>
                    <p className="text-sm font-semibold text-brand">{t.role}</p>
                    <p className="mt-2 leading-relaxed text-ink-muted">{t.text}</p>
                  </div>
                ))}
              </div>
              {isAbout && <p className="mt-6"><Link href={`${home}/team`} className="font-semibold text-brand underline underline-offset-2">Meet the team: who does what and how to reach us →</Link></p>}
            </section>
          )}
          {!isService && p.steps?.length > 0 && (
            <div id="how-it-works" className="scroll-mt-24">
              <RichSection sec={{ h2: p.stepsTitle, ordered: true, bullets: p.steps }} />
            </div>
          )}
          {p.schemaType === "Article" && (
            <aside className="mt-14 rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-wide text-brand">Who is behind this guide?</p>
              <p className="mt-3 leading-relaxed text-ink">
                This guide is published by {SITE.name}, the SEO, AEO and GEO agency owned and run by{" "}
                <Link href={`${home}/asad-amin`} className="font-semibold text-brand underline underline-offset-2">Asad Amin</Link> and{" "}
                <Link href={`${home}/aqsa`} className="font-semibold text-brand underline underline-offset-2">Aqsa</Link>.{" "}
                <Link href={`${home}/team`} className="font-semibold text-brand underline underline-offset-2">Meet the team</Link>.
              </p>
            </aside>
          )}
          <FaqList items={p.faq} title="Frequently asked questions" />
        </div>
      </section>
      {isService && <ToolsStrip title="Tools we work with" />}
      {isService && stepItems.length > 0 && <Steps id="how-it-works" title={p.stepsTitle} steps={stepItems} stepLabel="Step" />}
      {isService && <ProjectsDark title="Projects we have worked on" allHref={`${home}/our-work`} allLabel="All our work →" en />}
      {isService && related.length > 0 && (
        <section className="bg-white py-20">
          <div className="container-site">
            <h3 className="h2">More services</h3>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((n) => (
                <Link key={n.href} href={n.href} className="card transition-colors hover:border-brand">
                  <p className="text-lg font-extrabold">{n.page.h1}</p>
                  <p className="mt-2 text-sm text-ink-muted">{n.page.tagline}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-brand">Read more →</span>
                </Link>
              ))}
              <Link href={`${home}/contact`} className="card transition-colors hover:border-brand">
                <p className="text-lg font-extrabold">Not sure what you need?</p>
                <p className="mt-2 text-sm text-ink-muted">Describe your situation and we will suggest a plan.</p>
                <span className="mt-4 inline-block text-sm font-bold text-brand">Contact us →</span>
              </Link>
            </div>
          </div>
        </section>
      )}
      <section id="contact" className="scroll-mt-20 bg-[#F5F7FA] py-20">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2">{p.contactTitle}</h2>
          <p className="lead mt-3">{p.contactLead}</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(p.mailSubject)}`} className="btn-primary mt-6 inline-block">
            Email {SITE.email}
          </a>
        </div>
      </section>
      {isService && <SupportBand title={`Need help with ${p.serviceType === "Website design" ? "your website" : "SEO"}?`} href={`${home}/contact`} label="Contact us" en />}
      {(isGuide || isCollection) && <div className="pb-20"><CtaBand title="Want help with SEO or a new website?" href={`${home}/contact`} label="Contact us" en /></div>}
      {isAbout && <SupportBand title="Want to work with us?" href={`${home}/contact`} label="Contact us" en />}
    </>
  );
}
