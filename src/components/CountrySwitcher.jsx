import Link from "next/link";
import { MARKETS } from "@/lib/i18n";

// Synlig landsväljare (ingen automatisk omdirigering efter IP).
export default function CountrySwitcher({ current = "", label = "Land och språk" }) {
  const live = MARKETS.filter((m) => m.label && m.live);
  if (live.length < 2) return null; // bara svenska: ingen väljare
  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/60">
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">{label}</span>
      {live.map((m) => (
        <Link key={m.hreflang} href={m.home || "/"} hrefLang={m.hreflang}
          className={m.prefix === current ? "font-semibold text-white" : "hover:text-white"}>
          {m.label}
        </Link>
      ))}
    </nav>
  );
}
