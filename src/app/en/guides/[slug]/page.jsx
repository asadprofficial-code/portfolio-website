import { notFound } from "next/navigation";
import { EN_GUIDES, getEnGuide } from "@/data/enGuides";
import EnGuideView, { enGuideMetadata } from "@/components/EnGuideView";
export const dynamicParams = false;

export function generateStaticParams() {
  return EN_GUIDES.map((g) => ({ slug: g.path.split("/").pop() }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = getEnGuide(slug);
  return g ? enGuideMetadata(g) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const g = getEnGuide(slug);
  if (!g) notFound();
  return <EnGuideView g={g} />;
}
