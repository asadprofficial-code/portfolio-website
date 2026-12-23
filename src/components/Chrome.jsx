"use client";

import { usePathname } from "next/navigation";
import { isEnglish } from "@/lib/i18n";

// Visar svensk eller engelsk sidhuvud/sidfot beroende på adressen.
export default function Chrome({ sv, en }) {
  return isEnglish(usePathname()) ? en : sv;
}
