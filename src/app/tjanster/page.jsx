import HeroImage from "@/components/sections/HeroImage";
import Link from "next/link";
import Image from "@/components/Img";
import { SERVICES } from "@/data/services";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Tjänster: SEO, hemsidor och webbutveckling",
  description: "SEO-byrå och webbyrå för småföretag: SEO-analys, löpande SEO, hemsidor, webbutiker i Shopify och WooCommerce och webbutveckling, med tydlig offert.",
  alternates: { canonical: "/tjanster" },
};

export default function TjansterPage() {
  return (
    <>
      <HeroImage
        image="/img/services-hero.webp"
        crumbs={[{ href: "/", label: "Hem" }, { label: "Tjänster" }]}
        title="Våra tjänster"
        tagline="SEO som ger fler kunder och hemsidor som är byggda för att synas."
        description="Välj en tjänst för att läsa vad som ingår, eller kontakta oss så föreslår vi var ni ska börja."
        primary={{ href: "/kontakta-oss", label: "Få en gratis SEO-koll" }}
        secondary={{ href: "#tjanster-lista", label: "Se alla tjänster" }}
      />
      <section id="tjanster-lista" className="container-site grid scroll-mt-20 gap-6 py-16 md:grid-cols-2">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/tjanster/${s.slug}`} className="card flex gap-5 transition-colors hover:border-brand">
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
      <CtaBand />
    </>
  );
}
