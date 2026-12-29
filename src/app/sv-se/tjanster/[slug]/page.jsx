import { hreflangFor } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/data/services";
import { absoluteUrl } from "@/lib/site";
import ServiceView from "@/components/ServiceView";
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/sv-se/tjanster/${s.slug}`, languages: hreflangFor(`/sv-se/tjanster/${s.slug}`) },
    openGraph: { locale: "sv_SE", title: s.metaTitle, description: s.metaDescription, images: [absoluteUrl(s.heroImage || s.image)] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <ServiceView
      s={s}
      path={`/sv-se/tjanster/${s.slug}`}
      crumbs={[{ href: "/sv-se", label: "Hem" }, { href: "/sv-se/tjanster", label: "Tjänster" }, { label: s.name }]}
    />
  );
}
