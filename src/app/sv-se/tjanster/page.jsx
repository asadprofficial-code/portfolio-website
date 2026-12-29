import { hreflangFor } from "@/lib/i18n";
import HeroImage from "@/components/sections/HeroImage";
import Link from "next/link";
import Image from "@/components/Img";
import { SERVICES } from "@/data/services";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Tjänster: SEO, hemsidor och webbutveckling",
  description: "SEO-byrå och webbyrå för småföretag: SEO-analys, löpande SEO, hemsidor, webbutiker i Shopify och WooCommerce och webbutveckling, med tydlig offert.",
  alternates: { canonical: "/sv-se/tjanster", languages: hreflangFor("/sv-se/tjanster") },
};

export default function TjansterPage() {
  return (
    <>
      <HeroImage
        image="/img/services-hero.webp"
        crumbs={[{ href: "/sv-se", label: "Hem" }, { label: "Tjänster" }]}
        title="Våra tjänster"
        tagline="SEO som ger fler kunder och hemsidor som är byggda för att synas."
        description="Välj en tjänst för att läsa vad som ingår, eller kontakta oss så föreslår vi var ni ska börja."
        primary={{ href: "/sv-se/kontakta-oss", label: "Få en gratis SEO-koll" }}
        secondary={{ href: "#tjanster-lista", label: "Se alla tjänster" }}
      />
      <section id="tjanster-lista" className="container-site grid scroll-mt-20 gap-6 py-16 md:grid-cols-2">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/sv-se/tjanster/${s.slug}`} className="card flex gap-5 transition-colors hover:border-brand">
            <div className="relative hidden h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:block">
              <Image src={s.image} alt="" fill sizes="112px" className="object-cover" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{s.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{s.short}</p>
              <ul className="mt-3 space-y-1 text-sm text-ink-muted">
                {s.bullets.slice(0, 3).map((i) => <li key={i}>• {i}</li>)}
              </ul>
            </div>
          </Link>
        ))}
      </section>
      <section className="container-site max-w-3xl pb-4">
        <h2 className="h2">Var kan ni läsa mer innan ni bestämmer er?</h2>
        <ul className="mt-6 space-y-3 text-ink-muted">
          <li><Link className="font-bold text-brand" href="/sv-se/priser">Priser</Link>: vad som påverkar priset på SEO och hemsidor, och hur vår offert fungerar.</li>
          <li><Link className="font-bold text-brand" href="/sv-se/guide/sokmotoroptimering">Guide till sökmotoroptimering</Link>: vad SEO är och hur det ger fler kunder.</li>
          <li><Link className="font-bold text-brand" href="/sv-se/guide/bygga-hemsida-foretag">Bygga hemsida för företag</Link>: stegen från plan till lansering.</li>
          <li><Link className="font-bold text-brand" href="/sv-se/ordlista">SEO-ordlista</Link>: begreppen i SEO-rapporter, förklarade enkelt.</li>
          <li><Link className="font-bold text-brand" href="/sv-se/referenser">Referenser</Link> och <Link className="font-bold text-brand" href="/sv-se/om-oss">om oss</Link>: riktiga projekt och teamet bakom dem.</li>
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
