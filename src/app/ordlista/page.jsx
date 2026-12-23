import { ORDLISTA } from "@/data/pages";
import GuideView, { guideMetadata } from "@/components/GuideView";

export const metadata = guideMetadata(ORDLISTA, "/ordlista");

export default function Page() {
  return <GuideView g={ORDLISTA} path="/ordlista" crumbs={[{ href: "/", label: "Hem" }, { label: "SEO-ordlista" }]} />;
}
