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
          <h2 className="text-center text-[40px] font-extrabold uppercase italic leading-none tracking-[-0.03em] text-[#081C2D] sm:text-[60px]">{p.teamTitle}</h2>
          {p.teamLead && <p className="mx-auto mt-4 max-w-2xl text-center text-lg italic text-ink-muted">{p.teamLead}</p>}
          <div className="mx-auto mt-14 grid max-w-4xl gap-x-8 gap-y-14 md:grid-cols-2">
            {p.people.map((t) => (
              <article key={t.key} id={t.key} className="scroll-mt-24">
                {/* Snedställt fotokort med grön accent och namnlist, i sajtens navy och gröna färger */}
                <div className="relative px-2 pt-3">
                  <div className="absolute left-[16%] top-0 h-24 w-2/5 -skew-x-[20deg] border-l-[6px] border-t-[6px] border-brand" aria-hidden />
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#081C2D] [clip-path:polygon(20%_0,100%_0,80%_100%,0_100%)]">
                    <Img src={t.image} alt={`${t.name}, ${t.role}`} fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" />
                  </div>
                </div>
                <div className="relative z-10 -mt-8 w-[80%] -skew-x-[20deg] border-l-[10px] border-brand bg-[#081C2D] px-6 py-3 shadow-lg">
                  <div className="skew-x-[20deg]">
                    <h3 className="text-xl font-extrabold uppercase text-white">{t.name}</h3>
                    <p className="text-sm font-semibold italic text-[#7FD8B6]">{t.role}</p>
                  </div>
                </div>
                <div className="mt-6 px-1">
                  <p className="leading-relaxed text-ink-muted">{t.text}</p>
                  <p className="mt-5 text-sm font-bold text-ink">{t.doesTitle}</p>
                  <ul className="mt-2 space-y-2">
                    {t.does.map((d) => (
                      <li key={d} className="flex gap-3 text-ink-muted"><span className="font-bold text-brand">✓</span>{d}</li>
                    ))}
                  </ul>
                  {t.linkedin && (
                    <a href={t.linkedin} rel="noopener noreferrer" target="_blank" className="mt-4 inline-block text-sm font-bold text-brand underline underline-offset-2">
                      {t.name} on {p.linkedinLabel}
                    </a>
                  )}
                </div>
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
