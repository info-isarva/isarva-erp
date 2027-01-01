// Plain table that scrolls sideways inside its own box on phones. `rows` is an array of arrays; column one is the row heading.
export default function DataTable({ caption, head, rows }) {
  return (
    <div tabIndex={0} role="region" aria-label={caption} className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
            {head.map((label) => (
              <th key={label} scope="col" className="min-w-28 px-4 py-3 font-bold">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">
          {rows.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row" className="px-4 py-3 align-top font-semibold text-slate-900">{label}</th>
              {cells.map((cell, index) => (
                <td key={index} className="px-4 py-3 align-top">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
