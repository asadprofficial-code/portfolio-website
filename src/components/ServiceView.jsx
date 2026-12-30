import { SITE, absoluteUrl } from "@/lib/site";
import HeroImage from "@/components/sections/HeroImage";
import ToolsStrip from "@/components/sections/ToolsStrip";
import TechStackGrid from "@/components/sections/TechStackGrid";
import ImageText from "@/components/sections/ImageText";
import Steps from "@/components/sections/Steps";
import CenteredText from "@/components/sections/CenteredText";
import ProjectsDark from "@/components/sections/ProjectsDark";
import RelatedServices from "@/components/sections/RelatedServices";
import SupportBand from "@/components/sections/SupportBand";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import ContactForm from "@/components/ContactForm";

// Gemensam layout för tjänstesidor och stadssidor (samma sektioner i samma ordning).
// path: sidans adress. crumbs: brödsmulor. area: { "@type": "City"|"Country", name }. serviceSlug: tjänst för formulär och relaterade tjänster.
export default function ServiceView({ s, path, crumbs, area = { "@type": "Country", name: "Sverige" }, serviceSlug }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.h1,
      serviceType: s.name,
      description: s.metaDescription,
      url: absoluteUrl(path),
      areaServed: area,
      provider: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href || path) })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    // Extra nodes a page can add (AI-söksidorna: WebPage med dateModified).
    ...(s.extraSchema ? s.extraSchema(path, { absoluteUrl, SITE }) : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage
        image={s.heroImage}
        crumbs={crumbs}
        title={s.h1}
        tagline={s.tagline}
        description={s.intro}
        primary={s.primaryCta || { href: "/sv-se/kontakta-oss", label: "Kontakta oss" }}
        secondary={{ href: "#sa-fungerar-det", label: "Så fungerar det" }}
      />

      {/* Huvudtexten – samma placering som Techknights tjänstesidor */}
      <section className="bg-white py-16">
        <div className="container-site mx-auto max-w-3xl">
          <ul className="space-y-3 rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-ink"><span className="font-bold text-brand">✓</span>{b}</li>
            ))}
          </ul>
          {s.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
        </div>
      </section>

      <ToolsStrip />
      <TechStackGrid title={s.techTitle} intro={s.techIntro} items={s.tech} />
      <ImageText image={s.whyImage} title={s.whyTitle} bullets={s.why} muted />
      <Steps id="sa-fungerar-det" title={s.stepsTitle} steps={s.steps} />
      {s.alts.map((a, i) => (
        <ImageText key={a.title} level="h3" image={a.image} title={a.title} body={a.body} reverse={a.reverse}
          cta={{ href: "/sv-se/kontakta-oss", label: "Få ett förslag" }} muted={i % 2 === 1} />
      ))}
      <CenteredText title={s.centeredTitle} body={s.centeredBody} />
      <ProjectsDark title={`Projekt där vi har arbetat med ${s.projectsLabel || s.name}`} />
      <RelatedServices current={serviceSlug || s.slug} />

      <section className="bg-white pb-20">
        <div className="container-site mx-auto max-w-3xl"><FaqList items={s.faq} /></div>
      </section>

      <section id="kontakt" className="scroll-mt-20 bg-[#F5F7FA] py-20">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2">{s.formTitle || "Berätta om ert projekt"}</h2>
          <p className="lead mt-3">{s.formLead || "Skicka några rader så återkommer vi inom en arbetsdag med ett förslag."}</p>
          <div className="mt-6"><ContactForm defaultService={serviceSlug || s.slug} /></div>
        </div>
      </section>

      <SupportBand title={s.supportTitle || `Hjälp med ${s.name}?`} />
    </>
  );
}
