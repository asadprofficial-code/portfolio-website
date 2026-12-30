// "Kort svar"-ruta högst upp: ett direkt svar, nyckelfakta i en tabell och när sidan senast uppdaterades.
// Svar och fakta högt upp på sidan är lättast för läsare, Google och AI-sök (AEO och GEO) att citera.
export default function KeyFacts({ label, answer, facts = [], updatedLabel, updated, dateTime }) {
  if (!answer && !facts.length) return null;
  return (
    <div className="rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
      <p className="text-sm font-bold uppercase tracking-wide text-brand">{label}</p>
      {answer && <p className="mt-3 text-lg leading-relaxed text-ink">{answer}</p>}
      {facts.length > 0 && (
        <table className="mt-5 w-full text-left text-[15px]">
          <tbody>
            {facts.map(([k, v]) => (
              <tr key={k} className="border-t border-line">
                <th scope="row" className="w-2/5 py-3 pr-4 align-top font-bold">{k}</th>
                <td className="py-3 text-ink-muted">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {updated && <p className="mt-4 text-sm text-ink-muted">{updatedLabel} <time dateTime={dateTime}>{updated}</time></p>}
    </div>
  );
}
