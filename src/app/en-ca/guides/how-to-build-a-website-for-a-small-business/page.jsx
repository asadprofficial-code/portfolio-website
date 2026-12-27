import { getEnPage } from "@/data/en";
import EnServiceView, { enMetadata } from "@/components/EnServiceView";

const p = getEnPage("/en-ca/guides/how-to-build-a-website-for-a-small-business");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnServiceView p={p} />;
}
