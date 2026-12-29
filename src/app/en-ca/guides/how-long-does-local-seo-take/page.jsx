import { getEnPage } from "@/data/en";
import EnServiceView, { enMetadata } from "@/components/EnServiceView";

const p = getEnPage("/en-ca/guides/how-long-does-local-seo-take");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnServiceView p={p} />;
}
