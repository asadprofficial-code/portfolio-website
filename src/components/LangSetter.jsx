"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { marketFromPath } from "@/lib/i18n";

// Rätt lang-attribut efter navigering i webbläsaren. Den statiska HTML:en får rätt värde i byggskriptet.
export default function LangSetter() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = marketFromPath(pathname).lang;
  }, [pathname]);
  return null;
}
