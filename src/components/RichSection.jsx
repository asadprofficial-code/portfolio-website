// Samma sektionsformat som Techknights tjänstesidor: body, bullets (ordered), plans (priskort), table, after.
// Interna länkar i texten skrivs som [länktext](/sökväg) och blir en Next.js-länk.
import Link from "next/link";

export function Rich({ text }) {
  const parts = String(text).split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)]*\))/g);
  return parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)]*)\)$/);
    if (!m) return p;
    // External links (profile pages): a plain <a>, opened in a new tab.
    if (m[2].startsWith("https://")) return <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-2">{m[1]}</a>;
    return <Link key={i} href={m[2]} className="font-semibold text-brand underline underline-offset-2">{m[1]}</Link>;
  });
}

export const slugify = (t) =>
  t.toLowerCase().replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);

export default function RichSection({ sec }) {
  const List = sec.ordered ? "ol" : "ul";
  return (
    <section className="mt-14 scroll-mt-24" id={slugify(sec.h2)}>
      <h2 className="h2">{sec.h2}</h2>
      <div className="prose-site mt-5">
        {asList(sec.body).map((p) => <p key={p}><Rich text={p} /></p>)}
      </div>
      {sec.bullets?.length > 0 && (
        <List className={`mt-2 space-y-3 ${sec.ordered ? "list-none" : ""}`}>
          {sec.bullets.map((b, i) => (
            <li key={b} className="flex gap-3 leading-relaxed text-ink-muted">
              <span className="mt-0.5 shrink-0 font-bold text-brand">{sec.ordered ? `${i + 1}.` : "✓"}</span>
              <span><Rich text={b} /></span>
            </li>
          ))}
        </List>
      )}
      {sec.plans?.length > 0 && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {sec.plans.map((pl) => (
            <div key={pl.name} className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold">{pl.name}</h3>
              <p className="text-sm font-semibold text-brand">{pl.size}</p>
              <p className="mt-4 text-3xl font-extrabold text-ink">{pl.price}</p>
              <p className="text-sm text-ink-muted">{sec.perLabel || "per month"}</p>
              <p className="mt-3 leading-relaxed text-ink-muted">{pl.fit}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {pl.includes.map((it) => (
                  <li key={it} className="flex gap-2 text-[15px] text-ink"><span className="font-bold text-brand">✓</span>{it}</li>
                ))}
              </ul>
              {sec.planCta && (sec.planCta.href.startsWith("/")
                ? <Link href={sec.planCta.href} className="btn-primary mt-6 inline-block text-center">{sec.planCta.label}</Link>
                : <a href={sec.planCta.href} className="btn-primary mt-6 inline-block text-center">{sec.planCta.label}</a>)}
            </div>
          ))}
        </div>
      )}
      {sec.table && (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <thead className="bg-brand-light">
              <tr>{sec.table.head.map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {sec.table.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line align-top">
                  {row.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? "font-semibold" : "text-ink-muted"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {asList(sec.after).length > 0 && (
        <div className="prose-site mt-5">{asList(sec.after).map((p) => <p key={p}><Rich text={p} /></p>)}</div>
      )}
    </section>
  );
}
