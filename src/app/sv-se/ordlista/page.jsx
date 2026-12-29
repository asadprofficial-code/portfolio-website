import { ORDLISTA } from "@/data/pages";
import GuideView, { guideMetadata } from "@/components/GuideView";

export const metadata = guideMetadata(ORDLISTA, "/sv-se/ordlista");

export default function Page() {
  return <GuideView g={ORDLISTA} path="/sv-se/ordlista" crumbs={[{ href: "/sv-se", label: "Hem" }, { label: "SEO-ordlista" }]} />;
}
