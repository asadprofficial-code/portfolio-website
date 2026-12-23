import Link from "next/link";
import { SITE, absoluteUrl } from "@/lib/site";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import { hreflangFor } from "@/lib/i18n";

// Shared English guide (/en/guides/...): short answer first, question headings, FAQ, links to each country page.
export function enGuideMetadata(g) {
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: absoluteUrl(g.path), languages: hreflangFor(g.path) },
    openGraph: { type: "article", locale: "en_US", title: g.metaTitle, description: g.metaDescription, images: [absoluteUrl(g.heroImage)] },
  };
}

export default function EnGuideView({ g }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.metaDescription,
      inLanguage: "en",
      datePublished: g.published,
      dateModified: g.updated || g.published,
      image: absoluteUrl(g.heroImage),
      mainEntityOfPage: absoluteUrl(g.path),
      author: { "@id": `${SITE.url}/#organization` },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en",
      mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage image={g.heroImage} title={g.h1} tagline={g.tagline} tall={false} />
      <section className="bg-white py-16">
        <article className="container-site mx-auto max-w-3xl">
          <div className="rounded-3xl bg-[#f8f7fc] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-brand">Short answer</p>
            <p className="mt-3 text-lg leading-relaxed text-ink">{g.answer}</p>
          </div>
          {g.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          <FaqList items={g.faq} title="Frequently asked questions" />
        </article>
      </section>
      <section id="contact" className="scroll-mt-20 bg-[#f8f7fc] py-20">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2">Want help with your Shopify SEO?</h2>
          <p className="lead mt-3">We work with Shopify stores in the UK, the US and Canada. Pick your country to see how we can help, or email us your store URL for a free check.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/en-gb" className="btn-primary">United Kingdom</Link>
            <Link href="/en-us" className="btn-primary">United States</Link>
            <Link href="/en-ca/shopify-seo-services" className="btn-primary">Canada</Link>
          </div>
        </div>
      </section>
    </>
  );
}
