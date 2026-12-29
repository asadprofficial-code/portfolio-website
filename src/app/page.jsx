import { getEnPage } from "@/data/en";
import { enMetadata } from "@/components/EnServiceView";
import EnHomeView from "@/components/EnHomeView";
import { SITE } from "@/lib/site";

const p = getEnPage("/");
// Rotens titelmall gäller inte sidan i samma mapp, så namnet läggs till här.
export const metadata = { ...enMetadata(p), title: { absolute: `${p.metaTitle} | ${SITE.name}` } };

export default function Page() {
  return <EnHomeView p={p} />;
}
