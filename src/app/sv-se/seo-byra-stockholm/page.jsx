import CityPage, { cityMetadata } from "@/components/CityPage";

export const metadata = cityMetadata("seo-byra-stockholm");

export default function Page() {
  return <CityPage slug="seo-byra-stockholm" />;
}
