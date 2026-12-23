import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/data/guides";
import GuideView, { guideMetadata } from "@/components/GuideView";
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = getGuide(slug);
  return g ? guideMetadata(g, `/guide/${g.slug}`) : {};
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  return <GuideView g={g} path={`/guide/${g.slug}`} crumbs={[{ href: "/", label: "Hem" }, { label: "Guide" }, { label: g.name }]} />;
}
