import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/data/guides";
import { SITE, absoluteUrl } from "@/lib/site";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: `/guide/${g.slug}` },
    openGraph: { type: "article", title: g.metaTitle, description: g.metaDescription, images: [absoluteUrl(g.heroImage)] },
  };
}

// Guidesida: svaret först, frågor som rubriker, FAQ och länkar till tjänsterna.
export default async function GuidePage({ params }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `/guide/${g.slug}`;
  const crumbs = [{ href: "/", label: "Hem" }, { label: "Guide" }, { label: g.name }];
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
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Hem", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: g.name, item: absoluteUrl(path) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage image={g.heroImage} crumbs={crumbs} title={g.h1} tagline={g.tagline} tall={false} />
      <section className="bg-white py-16">
        <article className="container-site mx-auto max-w-3xl">
          <div className="rounded-3xl bg-[#f8f7fc] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-brand">Kort svar</p>
            <p className="mt-3 text-lg leading-relaxed text-ink">{g.answer}</p>
          </div>
          {g.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          <FaqList items={g.faq} />
        </article>
      </section>
      <div className="pb-20">
        <CtaBand title="Vill ni ha hjälp med SEO?" />
      </div>
    </>
  );
}
