"use client";

import SiteHeader from "@/components/SiteHeader";

// Sidhuvud för de svenska sidorna: fyra länkar och Kontakta oss i toppen,
// resten av sidorna i burgermenyn (samma upplägg som de engelska länderna).
const NAV = [
  { href: "/tjanster/seo", label: "SEO" },
  { href: "/tjanster/webbdesign", label: "Webbdesign" },
  { href: "/referenser", label: "Referenser" },
  { href: "/om-oss", label: "Om oss" },
];

const GROUPS = [
  {
    title: "Tjänster",
    items: [
      { href: "/tjanster", label: "Alla tjänster" },
      { href: "/tjanster/seo", label: "SEO" },
      { href: "/tjanster/seo-analys", label: "SEO-analys" },
      { href: "/tjanster/seo-konsult", label: "SEO-konsult" },
      { href: "/tjanster/webbdesign", label: "Webbdesign" },
    ],
  },
  {
    title: "Städer",
    items: [
      { href: "/seo-byra-goteborg", label: "SEO-byrå Göteborg" },
      { href: "/seo-byra-stockholm", label: "SEO-byrå Stockholm" },
      { href: "/webbyra-goteborg", label: "Webbyrå Göteborg" },
    ],
  },
  {
    title: "Priser och guider",
    items: [
      { href: "/priser", label: "Priser" },
      { href: "/guide/sokmotoroptimering", label: "Guide: sökmotoroptimering" },
      { href: "/guide/bygga-hemsida-foretag", label: "Guide: bygga hemsida" },
      { href: "/ordlista", label: "SEO-ordlista" },
    ],
  },
  {
    title: "Företaget",
    items: [
      { href: "/referenser", label: "Referenser" },
      { href: "/om-oss", label: "Om oss" },
      { href: "/kontakta-oss", label: "Kontakta oss" },
      { href: "/integritetspolicy", label: "Integritetspolicy" },
    ],
  },
];

export default function Header() {
  return (
    <SiteHeader
      home="/"
      top={NAV}
      contact={{ href: "/kontakta-oss", label: "Kontakta oss" }}
      groups={GROUPS}
      labels={{ open: "Öppna meny", close: "Stäng meny", main: "Huvudmeny", full: "Hela menyn", menu: "Meny" }}
    />
  );
}
