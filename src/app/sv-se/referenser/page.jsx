import { hreflangFor } from "@/lib/i18n";
import HeroImage from "@/components/sections/HeroImage";
import Image from "@/components/Img";
import { VISIBLE_PROJECTS } from "@/data/projects";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Referenser: hemsidor, webbutiker och SEO",
  description: "Se projekt vi har arbetat med: SEO för svenska företag som Techknight, Nytt Tak, Bilping och Rut Assistans samt hemsidor och webbutiker.",
  alternates: { canonical: "/sv-se/referenser", languages: hreflangFor("/sv-se/referenser") },
};

export default function ReferenserPage() {
  return (
    <>
      <HeroImage
        image="/img/portfolio-hero.webp"
        crumbs={[{ href: "/sv-se", label: "Hem" }, { label: "Referenser" }]}
        title="Projekt vi har arbetat med"
        tagline="Riktiga projekt som ni kan besöka live."
        description="Shopify-butiker, webbplatser och SEO-uppdrag. Klicka dig vidare för att se sajterna."
        primary={{ href: "/sv-se/kontakta-oss", label: "Prata om ert projekt" }}
        secondary={{ href: "#projekt", label: "Se projekten" }}
      />
      <section id="projekt" className="container-site grid scroll-mt-20 gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {VISIBLE_PROJECTS.map((p) => (
          <article key={p.name} className="card !p-0 overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image src={p.image} alt={`${p.name}, ${p.type}`} fill sizes="(min-width:1024px) 360px, 100vw" className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-brand">{p.type}</p>
              <h2 className="mt-1 text-lg font-bold">{p.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{p.text}</p>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-brand">Besök sajten →</a>
              )}
            </div>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
