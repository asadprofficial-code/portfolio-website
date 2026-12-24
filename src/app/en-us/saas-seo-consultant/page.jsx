import { getEnPage } from "@/data/en";
import EnServiceView, { enMetadata } from "@/components/EnServiceView";

const p = getEnPage("/en-us/saas-seo-consultant");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnServiceView p={p} />;
}
