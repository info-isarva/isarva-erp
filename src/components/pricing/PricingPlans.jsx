'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { TIER_NAMES } from '../../lib/content/pricing';
import { MODULE_THEME, getDisplayPrice } from './pricingTheme';

// Shorter tab labels for phones (full names from the sm breakpoint up)
const SHORT_NAMES = { billsoft: 'BillSoft' };

export default function PricingPlans({ products, activeProduct, onSelectProduct, countryCode, billing, onOpenModal }) {
  const theme = MODULE_THEME[activeProduct.id];

  // Arrow-key navigation between product tabs (WAI-ARIA tabs pattern)
  const handleKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + products.length) % products.length;
    onSelectProduct(products[next].id);
    e.currentTarget.parentElement?.children[next]?.focus();
  };

  return (
    <section id="plans" className="section-padding bg-white">
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">Choose your product</span>
          <h2>Plans for every stage</h2>
          <p>Start small and upgrade any time — your data and settings move with you.</p>
        </div>

        {/* Product switcher: one track (like the billing toggle) so it reads as "pick one" */}
        <div id="plan-tabs" className="flex flex-col items-center gap-3 mb-10 scroll-mt-32">
          <span className="text-sm font-medium text-slate-500">Select a product to see its plans</span>
          <div
            role="tablist"
            aria-label="Products"
            className="grid grid-cols-2 lg:inline-flex gap-1.5 p-1.5 w-full max-w-md lg:w-auto lg:max-w-none rounded-2xl lg:rounded-full bg-slate-100 border border-slate-200"
          >
            {products.map((product, i) => {
              const isActive = product.id === activeProduct.id;
              const t = MODULE_THEME[product.id];
              const Icon = t.icon;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  id={`plan-tab-${product.id}`}
                  aria-selected={isActive}
                  aria-controls="plan-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onSelectProduct(product.id)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className={`group inline-flex items-center justify-center gap-2 min-h-11 px-3 sm:px-5 py-2.5 rounded-xl lg:rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    isActive ? t.tabActive : t.tabHover
                  }`}
                >
                  <span className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-colors ${isActive ? t.chip : t.iconHover}`}>
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span className="truncate sm:hidden">{SHORT_NAMES[product.id] || product.name}</span>
                  <span className="truncate hidden sm:inline">{product.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="plan-panel" role="tabpanel" aria-labelledby={`plan-tab-${activeProduct.id}`}>
          <p className="max-w-2xl mx-auto text-center mb-10">{activeProduct.tagline}</p>

          {/* One column (popular first) until lg; three columns from lg so cards never get squeezed on tablets */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-lg lg:max-w-6xl mx-auto">
            {activeProduct.tiers.map((tier, i) => {
              const price = getDisplayPrice(tier.price, countryCode, billing);
              const isPopular = Boolean(tier.popular);
              const ModuleIcon = theme.icon;
              return (
                // Popular tier gets a gradient border (outer wrapper) and a tinted surface.
                <div
                  key={`${activeProduct.id}-${tier.id}`}
                  className={`relative rounded-3xl min-w-0 ${theme.card} ${isPopular ? `p-0.5 order-first lg:order-none ${theme.glow}` : 'border bg-white'}`}
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  {isPopular && (
                    <span className={`absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${theme.tab}`}>
                      <Sparkles size={12} aria-hidden="true" />
                      Most popular
                    </span>
                  )}

                  <div className={`flex flex-col h-full rounded-3xl p-6 lg:p-8 text-left ${isPopular ? theme.tint : 'bg-white'}`}>
                    <div className="flex items-center gap-3">
                      <span className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${theme.chip}`}>
                        <ModuleIcon size={20} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3>{TIER_NAMES[i]}</h3>
                        <span className="block text-sm text-slate-500">{tier.bestFor}</span>
                      </div>
                    </div>

                    <div className="mt-6 min-h-16">
                      {price ? (
                        <>
                          <span className="block text-4xl font-extrabold tracking-tight text-slate-900">{price.amount}</span>
                          <span className="block text-sm text-slate-500 mt-1">{price.suffix}</span>
                        </>
                      ) : (
                        <>
                          <span className="block text-2xl font-extrabold tracking-tight text-slate-900">Pricing on request</span>
                          <span className="block text-sm text-slate-500 mt-1">Book a demo to get your price</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`${isPopular ? theme.btn : 'btn-brand-outline'} w-full mt-6`}
                      onClick={() => onOpenModal(price ? 'started' : 'demo', activeProduct.lead)}
                    >
                      {price ? 'Get started' : 'Book a demo'}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>

                    <div className="border-t border-slate-200/80 mt-6 pt-6">
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                        {i === 0 ? 'Includes' : `Everything in ${TIER_NAMES[i - 1]}, plus`}
                      </span>
                      <ul className="space-y-3 text-sm text-slate-700">
                        {tier.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${theme.chip}`}>
                              <Check size={12} strokeWidth={3} aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Link href={activeProduct.href} className={`inline-flex items-center gap-1.5 text-sm font-semibold ${theme.text} hover:underline underline-offset-4`}>
              See everything in {activeProduct.name}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
