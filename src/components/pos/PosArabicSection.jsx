import Link from 'next/link';
import { ArabicReceipt } from '../saudi/ArabicScreens';
import { renderTitleWithGradient } from '../../lib/render-title';

const POINTS = [
  ['The whole layout turns', 'Menus, buttons and totals start from the right in Arabic. They are not English screens with translated words.'],
  ['Each person picks a language', 'A cashier can work in English while the kitchen screen stays in Arabic.'],
  ['Receipts carry both', 'Dish names, the VAT line and your trade name print in Arabic, with English beside them if you want it.'],
];

export default function PosArabicSection() {
  return (
    <section id="arabic" className="section-padding bg-white scroll-mt-20">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="text-center lg:text-left">
            <span className="section-eyebrow mb-3">Arabic first</span>
            <h2 className="mb-4">{renderTitleWithGradient('Right-to-left Arabic, from order to receipt', 'from order to receipt')}</h2>
            <span lang="ar" dir="rtl" className="mb-6 block text-xl font-bold text-emerald-800">نظام نقاط بيع للمطاعم والمقاهي في المملكة</span>
            <ul className="space-y-5 text-left">
              {POINTS.map(([title, text]) => (
                <li key={title} className="border-l-4 border-emerald-600 pl-4">
                  <h3 className="mb-1">{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              Getting ready for ZATCA?{' '}
              <Link href="/blog/zatca-phase-2-guide" className="font-semibold text-emerald-700 underline underline-offset-2">Check your Phase 2 date</Link>.
            </p>
          </div>
          <ArabicReceipt />
        </div>
      </div>
    </section>
  );
}
