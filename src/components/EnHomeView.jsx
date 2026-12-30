import Link from "next/link";
import { SITE } from "@/lib/site";
import { VISIBLE_PROJECTS } from "@/data/projects";
import { getEnPage } from "@/data/en";
import { MARKETS } from "@/lib/i18n";
import Img from "@/components/Img";
import HeroImage from "@/components/sections/HeroImage";
import ToolsStrip from "@/components/sections/ToolsStrip";
import ProjectsFilter from "@/components/sections/ProjectsFilter";
import TechTabs from "@/components/sections/TechTabs";
import RichSection from "@/components/RichSection";
import FaqList from "@/components/FaqList";
import { enSchema } from "@/components/EnServiceView";
import { getTeamPage } from "@/data/team";

// Engelsk startsida med samma mönster som den svenska: hero med bild, verktygsrad, fyra kort,
// sex bildkort, SEO-text, stora tjänstekort, projekt med filter, tekniker, FAQ och kontakt.
// (Siffrorna från den svenska startsidan visas inte här, eftersom de inte är styrkta.)

const ICON_PATHS = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4.35-4.35",
  chart: "M4 19h16M7 15l4-4 3 3 5-6",
  monitor: "M4 5h16v11H4zM9 20h6M12 16v4",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6 2.6-2.5Z",
};

function LineIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

const TECH = [
  { title: "Web", items: ["WordPress", "Elementor", "Next.js", "React", "Tailwind", "HTML/CSS", "Figma"] },
  { title: "Online stores", items: ["Shopify", "WooCommerce", "WordPress", "Elementor", "Analytics 4", "PageSpeed"] },
  { title: "SEO and tracking", items: ["Search Console", "Analytics 4", "Semrush", "PageSpeed", "Lighthouse", "Next.js"] },
];

export default function EnHomeView({ p }) {
  const m = MARKETS.find((x) => x.home === p.path) || {};
  const home = m.prefix ?? p.path;
  const nav = m.nav || [];
  const services = nav.map((n) => ({ ...n, page: getEnPage(n.href) })).filter((n) => n.page);
  const optimise = p.hreflang === "en-GB" ? "Optimised" : "Optimized";
  const features = [
    { t: "SEO audit", icon: "search", d: "Find out what holds your site back and what to fix first." },
    { t: "Ongoing SEO", icon: "chart", d: "Keywords, technical fixes, content and a monthly report." },
    { t: "New website", icon: "monitor", d: `Fast, mobile-friendly and ${optimise.toLowerCase()} for Google from day one.` },
    { t: "Maintenance", icon: "wrench", d: "Updates, backups and changes whenever you need them." },
  ];
  const cards = services.slice(0, 6).map((n) => ({ t: n.label, d: n.page.tagline, img: n.page.heroImage, href: n.href }));
  const schema = enSchema(p);
  const team = getTeamPage(`${home}/team`);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroImage image={p.heroImage} title={p.h1} tagline={p.tagline} description={p.intro}
        primary={{ href: "#contact", label: p.ctaLabel }} secondary={{ href: "#services", label: "See our services" }} />

      <ToolsStrip title="Tools we work with" />

      <section className="bg-white py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">SEO and web</p>
            <h2 className="h2 mt-3">Everything you need to be found, in one place.</h2>
            <p className="lead mt-4">From a new website to ongoing SEO, with the same contact all the way.</p>
            <Link href={`${home}/services`} className="mt-6 inline-block font-bold text-brand">All services →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.t} className="card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white"><LineIcon name={f.icon} /></span>
                <h3 className="mt-4 font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-ink-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 bg-white pb-24">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <Link key={c.href} href={c.href} className="group overflow-hidden rounded-3xl border border-line bg-white transition-colors hover:border-brand">
              <div className="relative aspect-[16/10] bg-ink">
                <Img src={c.img} alt="" fill sizes="(min-width:1024px) 360px, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold">{c.t}</h3>
                <p className="mt-1 text-sm text-ink-muted">{c.d}</p>
                <span className="mt-3 inline-block text-sm font-bold text-brand">Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white pb-16">
        <div className="container-site mx-auto max-w-3xl">
          {p.bullets?.length > 0 && (
            <ul className="space-y-3 rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-ink"><span className="font-bold text-brand">✓</span>{b}</li>
              ))}
            </ul>
          )}
          {p.sections.map((sec) => <RichSection key={sec.h2} sec={sec} />)}
          {p.steps?.length > 0 && <RichSection sec={{ h2: p.stepsTitle, ordered: true, bullets: p.steps }} />}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-site">
          <p className="eyebrow">Services</p>
          <h3 className="h2 mt-3 max-w-2xl">Services that cover the whole way to more customers</h3>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.slice(0, 4).map((n) => (
              <Link key={n.href} href={n.href} className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-ink">
                <Img src={n.page.heroImage} alt="" fill sizes="(min-width:768px) 560px, 100vw" className="object-cover opacity-60 transition-opacity group-hover:opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 p-7">
                  <h3 className="text-2xl font-extrabold text-white">{n.page.h1}</h3>
                  <p className="mt-2 max-w-md text-white/75">{n.page.tagline}</p>
                  <span className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-brand">Read more</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-24">
        <div className="container-site">
          <p className="eyebrow">Our work</p>
          <h2 className="h2 mt-3">Which projects have we worked on?</h2>
          <p className="lead mt-4 max-w-2xl">SEO, websites and online stores for clients in several countries. <Link href={`${home}/our-work`} className="font-bold text-brand">See all our work →</Link></p>
          <ProjectsFilter projects={VISIBLE_PROJECTS} en />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-site">
          <p className="eyebrow">Technology</p>
          <h2 className="h2 mt-3">Which tools do we build and measure with?</h2>
          <TechTabs groups={TECH} label="Technology areas" />
        </div>
      </section>

      {team && (
        <section id="team" className="scroll-mt-20 bg-white py-24">
          <div className="container-site">
            <h2 className="h2 text-center">Who will you work with?</h2>
            <p className="lead mx-auto mt-4 max-w-2xl text-center">ASAD is owned and run by Asad Amin and Aqsa. You talk directly with the two of us, from the first call to the monthly report.</p>
            <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
              {team.people.map((t) => (
                <Link key={t.key} href={`${home}/${t.key}`} className="flex items-center gap-4 rounded-3xl bg-[#081C2D] p-4 text-white transition-colors hover:bg-[#0F2A40]">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <Img src={t.image} alt={`${t.name}, ${t.role}`} fill sizes="80px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{t.name}</span>
                    <span className="block text-sm text-[#7FD8B6]">{t.role}</span>
                    <span className="mt-1 block text-sm font-bold text-white/80">View profile →</span>
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-center"><Link href={`${home}/team`} className="font-semibold text-brand underline underline-offset-2">Meet the team: who does what →</Link></p>
          </div>
        </section>
      )}

      <section className="bg-[#F5F7FA] py-24">
        <div className="container-site mx-auto max-w-3xl">
          <h2 className="h2 text-center">Frequently asked questions</h2>
          <FaqList items={p.faq} title="" />
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-white py-20">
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
