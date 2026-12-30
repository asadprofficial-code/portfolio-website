import { SITE, absoluteUrl } from "@/lib/site";
import { hreflangFor } from "@/lib/i18n";
import HeroImage from "@/components/sections/HeroImage";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import SupportBand from "@/components/sections/SupportBand";
import Img from "@/components/Img";
import Link from "next/link";
import KeyFacts from "@/components/KeyFacts";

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
    url: absoluteUrl(`${p.home}/${t.key}`),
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
      ...(p.dateModified ? { dateModified: p.dateModified } : {}),
      mainEntity: { "@type": "ItemList", itemListElement: people.map((x, i) => ({ "@type": "ListItem", position: i + 1, item: { "@id": x["@id"] } })) },
    },
    // Ägarna som grundare av organisationen (samma @id som i layoutens Organization).
    { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE.url}/#organization`, founder: people.map((x) => ({ "@id": x["@id"] })), member: people.map((x) => ({ "@id": x["@id"] })) },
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
  // Ett kort per person (p.slots kan fylla raden med tomma platser, används inte just nu).
  const cards = [...p.people, ...Array.from({ length: Math.max(0, (p.slots || 0) - p.people.length) }, () => ({ empty: true }))];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema(p)) }} />
      <HeroImage image={p.heroImage} crumbs={p.crumbs} title={p.h1} tagline={p.tagline} description={p.intro} tall={false}
        primary={{ href: "#contact", label: p.ctaLabel }} />

      <section id="team" className="scroll-mt-20 bg-white py-20">
        <div className="container-site">
          <h2 className="h2 text-center">{p.teamTitle}</h2>
          {p.teamLead && <p className="lead mx-auto mt-4 max-w-2xl text-center">{p.teamLead}</p>}
          {/* Fyra kort i en rad: ägarna först. Ett kort utan namn (empty) är en tom plats tills uppgifterna finns. */}
          <div className={`mx-auto mt-12 grid gap-6 sm:grid-cols-2 ${cards.length > 2 ? "max-w-6xl lg:grid-cols-4" : "max-w-3xl"}`}>
            {cards.map((t, i) =>
              t.empty ? (
                <div key={`empty-${i}`} className="flex flex-col rounded-3xl border-2 border-dashed border-line bg-white p-3" aria-hidden>
                  <div className="flex aspect-square items-center justify-center rounded-2xl bg-[#F5F7FA]">
                    <svg viewBox="0 0 24 24" width="72" height="72" className="text-[#9AA3A8]" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" /></svg>
                  </div>
                  <p className="mt-4 text-center text-lg font-bold text-ink-muted">{p.emptyName}</p>
                  <p className="mb-3 text-center text-sm text-ink-muted">{p.emptyRole}</p>
                </div>
              ) : (
                <article key={t.key} id={t.key} className="flex scroll-mt-24 flex-col rounded-3xl bg-[#081C2D] p-3 text-white shadow-lg">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#0F2A40]">
                    <Img src={t.image} alt={`${t.name}, ${t.role}`} fill sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                    {t.owner && <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">{p.ownerLabel}</span>}
                  </div>
                  <h3 className="mt-4 text-center text-lg font-bold"><Link href={`${p.home}/${t.key}`} className="hover:text-[#7FD8B6]">{t.name}</Link></h3>
                  <p className="text-center text-sm text-[#7FD8B6]">{t.role}</p>
                  <div className="mb-2 mt-4 flex min-h-9 justify-center gap-2">
                    {t.linkedin && (
                      <a href={t.linkedin} rel="noopener noreferrer" target="_blank" aria-label={`${t.name} on ${p.linkedinLabel}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#081C2D] hover:bg-[#7FD8B6]">in</a>
                    )}
                    <a href={`mailto:${SITE.email}`} aria-label={`Email ${t.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#081C2D] hover:bg-[#7FD8B6]">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                    </a>
                  </div>
                </article>
              )
            )}
          </div>

          {/* Vad varje person gör för kunden */}
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {p.people.map((t) => (
              <div key={t.key} className="rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
                <p className="text-lg font-bold">{t.doesTitle}</p>
                <p className="mt-2 leading-relaxed text-ink-muted">{t.text}</p>
                <ul className="mt-4 space-y-2">
                  {t.does.map((d) => (
                    <li key={d} className="flex gap-3 text-ink-muted"><span className="font-bold text-brand">✓</span>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-16">
        <div className="container-site mx-auto max-w-3xl">
          <KeyFacts label="Key facts" facts={p.facts} updatedLabel="Last updated" updated={p.updated} dateTime={p.dateModified} />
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
