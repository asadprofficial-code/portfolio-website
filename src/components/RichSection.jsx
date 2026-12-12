// Samma sektionsformat som Techknights tjänstesidor: body, bullets (ordered), table, after.
// Interna länkar i texten skrivs som [länktext](/sökväg) och blir en Next.js-länk.
import Link from "next/link";

export function Rich({ text }) {
  const parts = String(text).split(/(\[[^\]]+\]\(\/[^)]*\))/g);
  return parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return m ? <Link key={i} href={m[2]} className="font-semibold text-brand underline underline-offset-2">{m[1]}</Link> : p;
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
