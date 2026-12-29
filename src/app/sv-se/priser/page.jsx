import { PRISER } from "@/data/pages";
import GuideView, { guideMetadata } from "@/components/GuideView";

export const metadata = guideMetadata(PRISER, "/sv-se/priser");

export default function Page() {
  return <GuideView g={PRISER} path="/sv-se/priser" crumbs={[{ href: "/sv-se", label: "Hem" }, { label: "Priser" }]} />;
}
