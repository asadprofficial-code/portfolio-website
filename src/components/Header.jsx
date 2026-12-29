"use client";

import SiteHeader from "@/components/SiteHeader";

// Sidhuvud för de svenska sidorna: fyra länkar och Kontakta oss i toppen,
// resten av sidorna i burgermenyn (samma upplägg som de engelska länderna).
const NAV = [
  { href: "/sv-se/tjanster/seo", label: "SEO" },
  { href: "/sv-se/tjanster/webbdesign", label: "Webbdesign" },
  { href: "/sv-se/referenser", label: "Referenser" },
  { href: "/sv-se/om-oss", label: "Om oss" },
];

const GROUPS = [
  {
    title: "Tjänster",
    items: [
      { href: "/sv-se/tjanster", label: "Alla tjänster" },
      { href: "/sv-se/tjanster/seo", label: "SEO" },
      { href: "/sv-se/tjanster/seo-analys", label: "SEO-analys" },
      { href: "/sv-se/tjanster/seo-konsult", label: "SEO-konsult" },
      { href: "/sv-se/tjanster/webbdesign", label: "Webbdesign" },
    ],
  },
  {
    title: "Städer",
    items: [
      { href: "/sv-se/seo-byra-goteborg", label: "SEO-byrå Göteborg" },
      { href: "/sv-se/seo-byra-stockholm", label: "SEO-byrå Stockholm" },
      { href: "/sv-se/webbyra-goteborg", label: "Webbyrå Göteborg" },
    ],
  },
  {
    title: "Priser och guider",
    items: [
      { href: "/sv-se/priser", label: "Priser" },
      { href: "/sv-se/guide/sokmotoroptimering", label: "Guide: sökmotoroptimering" },
      { href: "/sv-se/guide/bygga-hemsida-foretag", label: "Guide: bygga hemsida" },
      { href: "/sv-se/ordlista", label: "SEO-ordlista" },
      { href: "/sv-se/guide/varfor-syns-inte-min-hemsida-pa-google", label: "Varför syns inte hemsidan?" },
      { href: "/sv-se/guide/vad-ar-on-page-seo", label: "Vad är on page SEO?" },
    ],
  },
  {
    title: "Företaget",
    items: [
      { href: "/sv-se/referenser", label: "Referenser" },
      { href: "/sv-se/om-oss", label: "Om oss" },
      { href: "/sv-se/kontakta-oss", label: "Kontakta oss" },
      { href: "/sv-se/integritetspolicy", label: "Integritetspolicy" },
    ],
  },
];

export default function Header() {
  return (
    <SiteHeader
      home="/sv-se"
      top={NAV}
      contact={{ href: "/sv-se/kontakta-oss", label: "Kontakta oss" }}
      groups={GROUPS}
      labels={{ open: "Öppna meny", close: "Stäng meny", main: "Huvudmeny", full: "Hela menyn", menu: "Meny" }}
    />
  );
}
