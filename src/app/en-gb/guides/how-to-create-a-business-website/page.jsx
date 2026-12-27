import { getEnPage } from "@/data/en";
import EnServiceView, { enMetadata } from "@/components/EnServiceView";

const p = getEnPage("/en-gb/guides/how-to-create-a-business-website");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnServiceView p={p} />;
}
