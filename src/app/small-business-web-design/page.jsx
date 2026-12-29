import { getEnPage } from "@/data/en";
import EnServiceView, { enMetadata } from "@/components/EnServiceView";

const p = getEnPage("/small-business-web-design");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnServiceView p={p} />;
}
