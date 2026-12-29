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
    alternates: { canonical: `/tjanster/${s.slug}`, languages: hreflangFor(`/tjanster/${s.slug}`) },
    openGraph: { title: s.metaTitle, description: s.metaDescription, images: [absoluteUrl(s.heroImage || s.image)] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <ServiceView
      s={s}
      path={`/tjanster/${s.slug}`}
      crumbs={[{ href: "/", label: "Hem" }, { href: "/tjanster", label: "Tjänster" }, { label: s.name }]}
    />
  );
}
