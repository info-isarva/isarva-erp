import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CardLinks({ label, items }) {
  return (
    <>
      <h2 className="sr-only">{label}</h2>
    <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
      {items.map(({ href, tag, title, text, cta }) => (
        <li key={href} className="card-shadow-emerald rounded-2xl border border-emerald-200/80 bg-white text-left">
          <Link href={href} className="flex h-full flex-col p-6">
            <span className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">{tag}</span>
            <h3 className="mb-2">{title}</h3>
            <p className="mb-4">{text}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
              {cta} <ArrowRight size={15} aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
}
