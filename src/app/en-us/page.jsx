import { getEnPage } from "@/data/en";
import { enMetadata } from "@/components/EnServiceView";
import EnHomeView from "@/components/EnHomeView";

const p = getEnPage("/en-us");
export const metadata = enMetadata(p);

export default function Page() {
  return <EnHomeView p={p} />;
}
