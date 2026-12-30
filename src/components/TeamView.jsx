import { SITE, absoluteUrl } from "@/lib/site";
import { hreflangFor } from "@/lib/i18n";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import SupportBand from "@/components/sections/SupportBand";
import Img from "@/components/Img";

// Teamsida (src/data/team.js): en kort hero, ett kort per person, sektioner, FAQ och kontakt.
export function teamMetadata(p) {
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: absoluteUrl(p.path), languages: hreflangFor(p.path) },
    openGraph: { type: "profile", locale: p.ogLocale, title: p.metaTitle, description: p.metaDescription, images: [absoluteUrl(p.heroImage)] },
  };
}

// Samma @id för en person på alla teamsidor, så att Google ser det som samma person.
export const personId = (key) => `${SITE.url}/#person-${key}`;

export function teamSchema(p) {
  const people = p.people.map((t) => ({
    "@type": "Person",
    "@id": personId(t.key),
    name: t.name,
    jobTitle: t.role,
    description: t.text,
    image: absoluteUrl(t.image),
    url: `${absoluteUrl(p.path)}#${t.key}`,
    worksFor: { "@id": `${SITE.url}/#organization` },
    knowsAbout: t.knowsAbout,
    ...(t.linkedin ? { sameAs: [t.linkedin] } : {}),
  }));
  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: p.h1,
      description: p.metaDescription,
      url: absoluteUrl(p.path),
      inLanguage: p.hreflang,
      about: { "@id": `${SITE.url}/#organization` },
      mainEntity: { "@type": "ItemList", itemListElement: people.map((x, i) => ({ "@type": "ListItem", position: i + 1, item: { "@id": x["@id"] } })) },
    },
    ...people.map((x) => ({ "@context": "https://schema.org", ...x })),
    p.faq?.length > 0 && {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: p.hreflang,
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ].filter(Boolean);
}

export default function TeamView({ p }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema(p)) }} />
      <HeroImage image={p.heroImage} crumbs={p.crumbs} title={p.h1} tagline={p.tagline} description={p.intro} tall={false}
        primary={{ href: "#contact", label: p.ctaLabel }} />

      <section id="team" className="scroll-mt-20 bg-white py-20">
        <div className="container-site">
          <h2 className="h2 text-center">{p.teamTitle}</h2>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
            {p.people.map((t) => (
              <article key={t.key} id={t.key} className="scroll-mt-24 rounded-3xl border border-line bg-[#F5F7FA] p-6 sm:p-8">
                <div className="flex items-center gap-5">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full">
                    <Img src={t.image} alt={t.name} fill sizes="112px" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold">{t.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-brand">{t.role}</p>
                    {t.linkedin && (
                      <a href={t.linkedin} rel="noopener noreferrer" target="_blank" className="mt-2 inline-block text-sm font-bold text-brand underline underline-offset-2">
                        {p.linkedinLabel}
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-5 leading-relaxed text-ink-muted">{t.text}</p>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.12em] text-ink">{t.doesTitle}</p>
                <ul className="mt-3 space-y-2">
                  {t.does.map((d) => (
                    <li key={d} className="flex gap-3 text-ink-muted"><span className="font-bold text-brand">✓</span>{d}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-16">
        <div className="container-site mx-auto max-w-3xl">
          {p.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          <FaqList items={p.faq} title={p.faqTitle} />
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-[#F5F7FA] py-20">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2">{p.contactTitle}</h2>
          <p className="lead mt-3">{p.contactLead}</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(p.mailSubject)}`} className="btn-primary mt-6 inline-block">
            Email {SITE.email}
          </a>
        </div>
      </section>

      <SupportBand title={p.supportTitle} href={p.contactHref} label={p.contactLabel} en />
    </>
  );
}
