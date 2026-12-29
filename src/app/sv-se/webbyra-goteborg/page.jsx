import CityPage, { cityMetadata } from "@/components/CityPage";

export const metadata = cityMetadata("webbyra-goteborg");

export default function Page() {
  return <CityPage slug="webbyra-goteborg" />;
}
