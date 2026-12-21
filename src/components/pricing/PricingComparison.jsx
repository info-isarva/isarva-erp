'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Minus, ArrowRight, Layers } from 'lucide-react';
import { TIER_NAMES } from '../../lib/content/pricing';
import { MODULE_THEME } from './pricingTheme';

function CellValue({ value, theme, isPopular }) {
  if (value === true) {
    return (
      <>
        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${theme.radio}`} aria-hidden="true">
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
    <span className={`text-sm ${isPopular ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>{value}</span>
  );
}

// Shorter tab labels for phones (full names from the sm breakpoint up)
const SHORT_NAMES = { billsoft: 'Billing Software' };

// Arrow keys move between tabs (row on phones, column on lg)
// Badge column in a 5-col overlay that mirrors the fixed table (features = 2 cols, each plan = 1)
const POPULAR_COL = ['col-start-3', 'col-start-4', 'col-start-5'];

const KEY_STEP = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function PricingComparison({ products, activeProduct, onSelectProduct, onOpenModal }) {
  const reduce = useReducedMotion();
  const theme = MODULE_THEME[activeProduct.id];
  const popularIndex = activeProduct.tiers.findIndex((t) => t.popular);
  const groups = activeProduct.comparison;

  const handleKeyDown = (e, index) => {
    const step = KEY_STEP[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + products.length) % products.length;
    onSelectProduct(products[next].id);
    e.currentTarget.parentElement?.children[next]?.focus();
  };

  return (
    <section id="compare" className="relative section-padding">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50/70 via-white to-emerald-50/60" aria-hidden="true" />
      {/* Decorative mint shapes (may spill into neighbouring sections) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute top-1/4 -left-56 w-96 h-96 rounded-full bg-gradient-to-br from-brand-100/80 to-transparent" />
        <span className="absolute -top-40 -right-32 w-96 h-96 rounded-full bg-gradient-to-bl from-brand-200/70 via-brand-100/40 to-transparent" />
        <span className="absolute -bottom-48 left-1/4 w-96 h-96 rounded-full bg-gradient-to-t from-brand-100/60 to-transparent" />
      </div>

      <div className="site-container relative z-10">
        {/* Split: intro + product switcher left (centered below lg), full comparison table right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 xl:gap-x-12 gap-y-8 items-start">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:col-span-4 min-w-0" data-aos="fade-up">
            <span className="inline-flex items-center gap-4">
              <span className="px-4 py-1.5 rounded-full bg-brand-100">
                <span className="section-eyebrow">Compare plans</span>
              </span>
              <span className="w-14 h-px bg-brand-400" aria-hidden="true" />
            </span>
            <h2 className="mt-5">
              Every feature, <span className="text-gradient-brand">side by side</span>
            </h2>
            <p className="mt-4 max-w-xl">See exactly what each plan includes before you talk to us.</p>

            <span className="mt-8 mb-3 text-base font-bold text-slate-900">Select a product to compare plans</span>
            {/* Selectable product cards: 2×2 on phones, a column of rows from sm/lg.
                The active tint is one shared layoutId layer, so it slides between rows. */}
            <div role="tablist" aria-label="Products" aria-orientation="vertical" className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 w-full max-w-md">
              {products.map((product, i) => {
                const isActive = product.id === activeProduct.id;
                const t = MODULE_THEME[product.id];
                const Icon = t.icon;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    id={`compare-tab-${product.id}`}
                    aria-selected={isActive}
                    aria-controls="compare-panel"
                    tabIndex={isActive ? 0 : -1}
                    data-aos="fade-up"
                    data-aos-delay={100 + i * 70}
                    onClick={() => onSelectProduct(product.id)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className={`group relative flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 min-h-16 p-3 sm:px-4 rounded-2xl border bg-white text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                      isActive ? 'border-transparent' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reduce ? undefined : 'compare-active-row'}
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        className={`absolute inset-0 rounded-2xl border ${t.rowActive}`}
                        aria-hidden="true"
                      />
                    )}

                    <span
                      className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0 transition-colors duration-200 ${
                        isActive ? t.radio : t.chip
                      }`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </span>

                    <span className="relative flex-1 w-full sm:w-auto min-w-0">
                      <span className="block text-sm font-bold text-slate-900 sm:hidden">{SHORT_NAMES[product.id] || product.name}</span>
                      <span className="hidden sm:block truncate text-sm font-bold text-slate-900">{product.name}</span>
                      <span className="hidden sm:block mt-0.5 text-xs text-slate-500">{product.subtitle}</span>
                    </span>

                    {/* Radio-style indicator */}
                    <span
                      className={`relative hidden sm:flex items-center justify-center w-5 h-5 rounded-full border-2 shrink-0 transition-colors duration-200 ${
                        isActive ? t.radio : 'border-slate-300 bg-white text-transparent group-hover:border-slate-400'
                      }`}
                      aria-hidden="true"
                    >
                      <Check size={12} strokeWidth={3.5} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table: right column, spans both left rows on lg */}
          <div
            id="compare-panel"
            role="tabpanel"
            aria-labelledby={`compare-tab-${activeProduct.id}`}
            className="relative lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 min-w-0"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {/* PHONES (< md): stacked list — feature name on its own line, the 3 plan values below.
                Plan names stay pinned under the sticky navbar (81px → top-20). No overflow-hidden here, or sticky breaks. */}
            <div className="md:hidden rounded-3xl border border-slate-200 bg-white card-shadow-faq-emerald">
              <div className="sticky top-20 z-20 grid grid-cols-3 gap-1 p-2 rounded-t-3xl bg-white/95 backdrop-blur border-b border-slate-200" aria-hidden="true">
                {activeProduct.tiers.map((tier, i) => (
                  <span
                    key={tier.id}
                    className={`flex flex-col items-center justify-center rounded-xl px-1 py-2 text-center ${i === popularIndex ? theme.colTint : ''}`}
                  >
                    {i === popularIndex && <span className={`px-1.5 rounded-full text-xs font-bold ${theme.tab}`}>Popular</span>}
                    <span className="text-sm font-bold text-slate-900">{TIER_NAMES[i]}</span>
                  </span>
                ))}
              </div>

              {groups.map((group) => (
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

            {/* TABLETS + DESKTOP: comparison table (fixed columns: features 2/5, each plan 1/5,
                so the "Most popular" badge can sit on the card edge above its column) */}
            <div className="relative hidden md:block mt-5">
              {popularIndex >= 0 && (
                <span
                  className="absolute -top-4 inset-x-0 z-10 grid grid-cols-5 pointer-events-none"
                  aria-hidden="true"
                >
                  <span className={`flex justify-center ${POPULAR_COL[popularIndex]}`}>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${theme.tab}`}>Most popular</span>
                  </span>
                </span>
              )}
              <div className="rounded-3xl border border-white bg-white overflow-hidden card-shadow-faq-emerald">
                <table className="w-full table-fixed text-left border-collapse">
                  <caption className="sr-only">{activeProduct.name} plan comparison</caption>
                  <colgroup>
                    <col className="w-2/5" />
                    {activeProduct.tiers.map((tier) => (
                      <col key={tier.id} className="w-1/5" />
                    ))}
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col" className="p-4 xl:px-6 align-middle">
                        <span className="flex items-center gap-3">
                          <span className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${theme.chip}`} aria-hidden="true">
                            <Layers size={20} />
                          </span>
                          <span className="text-base font-bold text-slate-900">Features</span>
                        </span>
                      </th>
                      {activeProduct.tiers.map((tier, i) => {
                        const isPopular = i === popularIndex;
                        return (
                          <th
                            key={tier.id}
                            scope="col"
                            className={`px-3 pt-6 pb-4 text-center align-middle border-l border-slate-100 ${isPopular ? theme.colTint : ''}`}
                          >
                            {isPopular && <span className="sr-only">Most popular: </span>}
                            <span className="block text-lg font-bold text-slate-900">{TIER_NAMES[i]}</span>
                            <span className="block text-sm font-medium text-slate-500 mt-0.5">{tier.bestFor}</span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  {groups.map((group) => (
                    <tbody key={group.group}>
                      <tr>
                        <th
                          scope="colgroup"
                          colSpan={TIER_NAMES.length + 1}
                          className="bg-slate-50/80 px-4 xl:px-6 py-3 text-left"
                        >
                          <span className={`inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide ${theme.text}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${theme.tab}`} aria-hidden="true" />
                            {group.group}
                          </span>
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr key={row.label} className="group/row border-t border-slate-100">
                          <th
                            scope="row"
                            className="bg-white group-hover/row:bg-slate-50 transition-colors px-4 xl:px-6 py-3 text-sm font-medium text-slate-700"
                          >
                            {row.label}
                          </th>
                          {row.values.map((value, i) => {
                            const isPopular = i === popularIndex;
                            return (
                              <td
                                key={i}
                                className={`px-3 py-3 text-center border-l border-slate-100 transition-colors ${isPopular ? theme.colTint : 'group-hover/row:bg-slate-50'}`}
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

          </div>

          {/* Demo CTA: after the table in DOM (phones/tablets), moved under the tabs on lg.
              Module buttons are width:100% by design, so this wrapper sets the width. */}
          <div className="w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 lg:col-span-4 lg:col-start-1 lg:row-start-2">
            <button type="button" className={theme.btn} onClick={() => onOpenModal('demo', activeProduct.lead)}>
              Book a {activeProduct.name} demo
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
