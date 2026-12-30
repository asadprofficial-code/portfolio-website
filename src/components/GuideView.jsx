import { hreflangFor } from "@/lib/i18n";
import { SITE, absoluteUrl } from "@/lib/site";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";

// Informativ sida: kort svar först, frågor som rubriker, FAQ och länkar till tjänsterna.
// Används av guider, prissidan och ordlistan.
export function guideMetadata(g, path) {
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: path, languages: hreflangFor(path) },
    openGraph: { type: "article", locale: "sv_SE", title: g.metaTitle, description: g.metaDescription, images: [absoluteUrl(g.heroImage)] },
  };
}

export default function GuideView({ g, path, crumbs }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.metaDescription,
      datePublished: g.published,
      dateModified: g.updated || g.published,
      image: absoluteUrl(g.heroImage),
      mainEntityOfPage: absoluteUrl(path),
      author: { "@id": `${SITE.url}/#organization` },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs
        .filter((c) => c.href || c === crumbs[crumbs.length - 1])
        .map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href || path) })),
    },
  ];
  if (g.faq?.length) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  const plans = g.sections.flatMap((s) => s.plans || []);
  if (plans.length) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: g.h1,
      url: absoluteUrl(path),
      itemListElement: plans.map((pl) => ({
        "@type": "Offer",
        name: `${pl.name} (${pl.size})`,
        description: pl.fit,
        url: absoluteUrl(path),
        seller: { "@id": `${SITE.url}/#organization` },
        priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "USD", minPrice: pl.min, ...(pl.price.includes("+") ? {} : { maxPrice: pl.max }), unitText: "MONTH" },
        itemOffered: { "@type": "Service", name: "SEO, AEO och GEO", serviceType: "Sökmotoroptimering (SEO) och optimering för AI-sök (AEO och GEO)", provider: { "@id": `${SITE.url}/#organization` } },
      })),
    });
  }
  if (g.terms) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: g.h1,
      url: absoluteUrl(path),
      hasDefinedTerm: g.sections.filter((s) => s.term).map((s) => ({ "@type": "DefinedTerm", name: s.term, description: s.body[0] })),
    });
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage image={g.heroImage} crumbs={crumbs} title={g.h1} tagline={g.tagline} tall={false} />
      <section className="bg-white py-16">
        <article className="container-site mx-auto max-w-3xl">
          <div className="rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-brand">Kort svar</p>
            <p className="mt-3 text-lg leading-relaxed text-ink">{g.answer}</p>
          </div>
          {g.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          <FaqList items={g.faq} />
        </article>
      </section>
      <div className="pb-20">
        <CtaBand title={g.ctaTitle || "Vill ni ha hjälp med SEO eller en ny hemsida?"} />
      </div>
    </>
  );
}
