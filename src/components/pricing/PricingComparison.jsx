'use client';

import React from 'react';
import { Check, Minus, ArrowRight, ArrowLeftRight } from 'lucide-react';
import { TIER_NAMES } from '../../lib/content/pricing';
import { MODULE_THEME } from './pricingTheme';

function CellValue({ value, theme, isPopular }) {
  if (value === true) {
    return (
      <>
        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${isPopular ? theme.tab : theme.chip}`} aria-hidden="true">
          <Check size={14} strokeWidth={3} />
        </span>
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus size={18} className="mx-auto text-slate-300" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${isPopular ? 'bg-white text-slate-900 ring-1 ring-slate-200' : 'bg-slate-100 text-slate-700'}`}>
      {value}
    </span>
  );
}

export default function PricingComparison({ activeProduct, onOpenModal }) {
  const theme = MODULE_THEME[activeProduct.id];
  const popularIndex = activeProduct.tiers.findIndex((t) => t.popular);
  const ProductIcon = theme.icon;

  // Jump back to the product tabs and focus the selected one
  const handleChangeProduct = () => {
    document.getElementById('plan-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById(`plan-tab-${activeProduct.id}`)?.focus({ preventScroll: true });
  };

  return (
    <section id="compare" className="section-padding bg-slate-50">
      <div className="site-container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">Compare plans</span>
          <h2>Every feature, side by side</h2>
          <p>See exactly what each plan includes before you talk to us.</p>
        </div>

        {/* Shows which product is compared; the one switcher lives in the plans section above */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
          <span className={`inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white border border-slate-200 text-sm font-semibold ${theme.text}`}>
            <span className={`flex items-center justify-center w-7 h-7 rounded-full ${theme.chip}`}>
              <ProductIcon size={15} aria-hidden="true" />
            </span>
            Comparing {activeProduct.name} plans
          </span>
          <button
            type="button"
            onClick={handleChangeProduct}
            className="inline-flex items-center gap-1.5 min-h-11 px-2 text-sm font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
          >
            <ArrowLeftRight size={15} aria-hidden="true" />
            Change product
          </button>
        </div>

        {/* PHONES (< md): stacked list — feature name on its own line, the 3 plan values below.
            Plan names stay pinned under the sticky navbar (81px → top-20). No overflow-hidden here, or sticky breaks. */}
        <div className="md:hidden rounded-3xl border border-slate-200 bg-white card-shadow-faq-emerald">
          <div className="sticky top-20 z-20 grid grid-cols-3 gap-1 p-2 rounded-t-3xl bg-white/95 backdrop-blur border-b border-slate-200" aria-hidden="true">
            {activeProduct.tiers.map((tier, i) => (
              <span
                key={tier.id}
                className={`flex flex-col items-center justify-center rounded-xl px-1 py-2 text-center ${i === popularIndex ? theme.colTint : ''}`}
              >
                {i === popularIndex && (
                  <span className={`px-1.5 rounded-full text-xs font-bold ${theme.tab}`}>Popular</span>
                )}
                <span className="text-sm font-bold text-slate-900">{TIER_NAMES[i]}</span>
              </span>
            ))}
          </div>

          {activeProduct.comparison.map((group) => (
            <div key={group.group}>
              <span className={`flex items-center gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider ${theme.text}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${theme.tab}`} aria-hidden="true" />
                {group.group}
              </span>
              <dl>
                {group.rows.map((row) => (
                  <div key={row.label} className="px-3 py-3 border-b border-slate-100 last:border-b-0">
                    <dt className="px-1 mb-2 text-sm font-medium text-slate-700">{row.label}</dt>
                    <dd className="grid grid-cols-3 gap-1">
                      {row.values.map((value, i) => (
                        <span
                          key={i}
                          className={`flex items-center justify-center min-h-9 rounded-lg ${i === popularIndex ? theme.colTint : ''}`}
                        >
                          <span className="sr-only">{TIER_NAMES[i]}: </span>
                          <CellValue value={value} theme={theme} isPopular={i === popularIndex} />
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* TABLETS + DESKTOP: full comparison table */}
        <div className="hidden md:block relative rounded-3xl border border-slate-200 bg-white overflow-hidden card-shadow-faq-emerald" data-aos="fade-up">
          <div className="overflow-x-auto">
            <table className="w-full min-w-max text-left border-collapse">
              <caption className="sr-only">{activeProduct.name} plan comparison</caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="sticky left-0 z-10 bg-white p-4 lg:p-6 align-bottom text-xs font-bold uppercase tracking-wider text-slate-400">
                    Features
                  </th>
                  {activeProduct.tiers.map((tier, i) => {
                    const isPopular = i === popularIndex;
                    return (
                      <th
                        key={tier.id}
                        scope="col"
                        className={`min-w-36 lg:min-w-48 p-4 lg:p-6 text-center align-bottom ${isPopular ? theme.colTint : ''}`}
                      >
                        {isPopular && (
                          <span className={`inline-flex items-center px-2.5 py-0.5 mb-2 rounded-full text-xs font-bold ${theme.tab}`}>
                            Most popular
                          </span>
                        )}
                        <span className="block text-base font-bold text-slate-900">{TIER_NAMES[i]}</span>
                        <span className="block text-xs font-medium text-slate-500 mt-0.5">{tier.bestFor}</span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              {activeProduct.comparison.map((group) => (
                <tbody key={group.group}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={TIER_NAMES.length + 1}
                      className="sticky left-0 bg-slate-50 px-4 lg:px-6 py-3 text-left border-y border-slate-200"
                    >
                      <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${theme.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${theme.tab}`} aria-hidden="true" />
                        {group.group}
                      </span>
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="group/row border-t border-slate-100">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-white group-hover/row:bg-slate-50 transition-colors p-4 lg:px-6 text-sm font-medium text-slate-700 max-w-48 sm:max-w-none whitespace-normal"
                      >
                        {row.label}
                      </th>
                      {row.values.map((value, i) => {
                        const isPopular = i === popularIndex;
                        return (
                          <td
                            key={i}
                            className={`p-4 lg:px-6 text-center transition-colors ${isPopular ? theme.colTint : 'group-hover/row:bg-slate-50'}`}
                          >
                            <CellValue value={value} theme={theme} isPopular={isPopular} />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>

        {/* Module buttons are width:100% by design (for cards), so cap the wrapper */}
        <div className="w-full max-w-sm mx-auto mt-8">
          <button type="button" className={theme.btn} onClick={() => onOpenModal('demo', activeProduct.lead)}>
            Book a {activeProduct.name} demo
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
