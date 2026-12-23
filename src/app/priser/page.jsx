import { PRISER } from "@/data/pages";
import GuideView, { guideMetadata } from "@/components/GuideView";

export const metadata = guideMetadata(PRISER, "/priser");

export default function Page() {
  return <GuideView g={PRISER} path="/priser" crumbs={[{ href: "/", label: "Hem" }, { label: "Priser" }]} />;
}
