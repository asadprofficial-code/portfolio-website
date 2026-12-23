import CityPage, { cityMetadata } from "@/components/CityPage";

export const metadata = cityMetadata("seo-byra-goteborg");

export default function Page() {
  return <CityPage slug="seo-byra-goteborg" />;
}
