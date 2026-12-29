import { hreflangFor } from "@/lib/i18n";
import { getCityPage } from "@/data/cities";
import { absoluteUrl } from "@/lib/site";
import ServiceView from "@/components/ServiceView";

// Metadata och sida för en stadssida i src/data/cities.js.
export function cityMetadata(slug) {
  const c = getCityPage(slug);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: c.path, languages: hreflangFor(c.path) },
    openGraph: { locale: "sv_SE", title: c.metaTitle, description: c.metaDescription, images: [absoluteUrl(c.heroImage)] },
  };
}

export default function CityPage({ slug }) {
  const c = getCityPage(slug);
  return (
    <ServiceView
      s={c}
      path={c.path}
      area={{ "@type": "City", name: c.city }}
      serviceSlug={c.parent}
      crumbs={[
        { href: "/sv-se", label: "Hem" },
        { href: `/sv-se/tjanster/${c.parent}`, label: c.parentName },
        { label: c.city },
      ]}
    />
  );
}
