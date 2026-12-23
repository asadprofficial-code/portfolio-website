import { SITE, absoluteUrl } from "@/lib/site";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import { hreflangFor } from "@/lib/i18n";

export function enMetadata(p) {
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(p.path), languages: hreflangFor(p.path) },
    openGraph: { type: "website", locale: p.ogLocale, title: p.metaTitle, description: p.metaDescription, images: [absoluteUrl(p.heroImage)] },
  };
}

// Engelsk tjänstesida: hero, punktlista, sektioner med frågor som rubriker, FAQ och kontakt.
export default function EnServiceView({ p }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: p.h1,
      serviceType: p.serviceType,
      description: p.metaDescription,
      url: absoluteUrl(p.path),
      inLanguage: p.hreflang,
      areaServed: { "@type": "Country", name: p.country },
      provider: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: p.hreflang,
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage image={p.heroImage} title={p.h1} tagline={p.tagline} description={p.intro}
        primary={{ href: "#contact", label: p.ctaLabel }} secondary={{ href: "#how-it-works", label: "How it works" }} />
      <section className="bg-white py-16">
        <div className="container-site mx-auto max-w-3xl">
          <ul className="space-y-3 rounded-3xl bg-[#f8f7fc] p-6 sm:p-8">
            {p.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-ink"><span className="font-bold text-brand">✓</span>{b}</li>
            ))}
          </ul>
          {p.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          <div id="how-it-works" className="scroll-mt-24">
            <RichSection sec={{ h2: p.stepsTitle, ordered: true, bullets: p.steps }} />
          </div>
          <FaqList items={p.faq} title="Frequently asked questions" />
        </div>
      </section>
      <section id="contact" className="scroll-mt-20 bg-[#f8f7fc] py-20">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2">{p.contactTitle}</h2>
          <p className="lead mt-3">{p.contactLead}</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(p.mailSubject)}`} className="btn-primary mt-6 inline-block">
            Email {SITE.email}
          </a>
        </div>
      </section>
    </>
  );
}
