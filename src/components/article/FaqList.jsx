import { ChevronDown } from 'lucide-react';
import FaqJsonLd from '../FaqJsonLd';

// Questions as native <details>, so the answers work without JavaScript, plus the matching FAQ schema.
export default function FaqList({ faqs }) {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <div className="space-y-4">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group card-shadow-emerald rounded-2xl border border-emerald-200/80 bg-white text-left">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-bold text-slate-900 sm:px-6">
              {q}
              <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
            </summary>
            <p className="border-t border-slate-100 px-5 py-4 sm:px-6">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
