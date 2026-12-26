import React from 'react';
import { FileSpreadsheet } from 'lucide-react';

const time = (minutes) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

// The finished evening of the same team. Minutes are counted from 4 pm; everybody leaves at 10 pm.
export default function Timesheet({ names, team, end }) {
  return (
    <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 items-center gap-6 border-t border-brand-200 pt-12 text-left lg:grid-cols-12 lg:gap-16">
      <div className="flex gap-4 lg:col-span-5">
        <FileSpreadsheet size={26} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
        <div className="min-w-0">
          <h3 className="mb-1">Hours ready for payroll</h3>
          <p>Start, break and finish times are added up for each person. Export the timesheet and use it for salaries.</p>
        </div>
      </div>
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-xl border-2 border-brand-200 bg-white">
          <table className="w-full text-left text-xs tabular-nums text-slate-700 sm:text-base">
            <thead className="bg-brand-100 text-slate-900">
              <tr>
                {['Name', 'Start', 'Finish', 'Break', 'Hours'].map((title, i) => (
                  <th key={title} scope="col" className={`px-2 py-2 font-bold sm:px-4 ${i ? 'text-right' : ''}`}>{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {team.map(({ role, from, rest }, i) => {
                const pause = rest ? rest[1] - rest[0] : 0;
                return (
                  <tr key={role} className="border-t border-brand-100">
                    <th scope="row" className="px-2 py-2 font-semibold text-slate-900 sm:px-4">{names[i]}</th>
                    <td className="px-2 py-2 text-right sm:px-4">{time(240 + from)}</td>
                    <td className="px-2 py-2 text-right sm:px-4">{time(240 + end)}</td>
                    <td className="px-2 py-2 text-right sm:px-4">{time(pause)}</td>
                    <td className="px-2 py-2 text-right font-bold text-brand-700 sm:px-4">{time(end - from - pause)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <span className="mt-2 block text-right text-sm text-slate-600">An example evening</span>
      </div>
    </div>
  );
}
