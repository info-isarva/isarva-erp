import React from 'react';
import { Check, ArrowRight, Layers, Plus } from 'lucide-react';
import { SUITE_BUNDLE, PRICING_PRODUCTS } from '../../lib/content/pricing';
import { MODULE_THEME, getDisplayPrice } from './pricingTheme';

export default function PricingSuite({ countryCode, billing, onOpenModal }) {
  const price = getDisplayPrice(SUITE_BUNDLE.price, countryCode, billing);

  return (
    <section className="section-padding-sm bg-white">
      <div className="site-container">
        <div
          className="pre-footer-cta-dark card-shadow-dark-emerald relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand-900 to-brand-dark rounded-3xl p-6 sm:p-10 lg:p-12 border border-brand-500/30"
          data-aos="fade-up"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-400/20 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-32 left-1/4 w-80 h-80 rounded-full bg-teal-300/10 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-mesh-green opacity-30 pointer-events-none" aria-hidden="true" />

          <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center text-left">
            <div className="lg:col-span-3 min-w-0">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-brand-200 text-xs font-bold uppercase tracking-wider">
                <Layers size={14} aria-hidden="true" />
                Best value
              </span>
              <h2 className="mt-4">{SUITE_BUNDLE.name}</h2>
              <p className="mt-3 max-w-xl">{SUITE_BUNDLE.tagline}</p>

              {/* The four products in the bundle */}
              <ul className="flex flex-wrap items-center gap-2 mt-6" aria-label="Products included">
                {PRICING_PRODUCTS.map((product, i) => {
                  const Icon = MODULE_THEME[product.id].icon;
                  return (
                    <li key={product.id} className="inline-flex items-center gap-2">
                      {i > 0 && <Plus size={14} className="text-brand-300/60" aria-hidden="true" />}
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-sm font-medium text-white">
                        <Icon size={14} className="text-brand-200" aria-hidden="true" />
                        {product.name}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 text-sm text-slate-200">
                {SUITE_BUNDLE.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-400 text-brand-dark shrink-0">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 rounded-2xl bg-white/5 backdrop-blur border border-white/15 p-6 sm:p-8 text-center">
              <span className="block text-xs font-bold uppercase tracking-wider text-brand-200">All four products</span>
              {price ? (
                <>
                  <span className="block text-4xl font-extrabold tracking-tight text-white mt-3">{price.amount}</span>
                  <span className="block text-sm text-slate-300 mt-1">{price.suffix}</span>
                </>
              ) : (
                <>
                  <span className="block text-3xl font-extrabold tracking-tight text-white mt-3">Pricing on request</span>
                  <span className="block text-sm text-slate-300 mt-1">Book a demo to get your bundle price</span>
                </>
              )}
              <button type="button" className="btn-brand-primary w-full mt-6" onClick={() => onOpenModal('demo', '')}>
                Book a Full Suite demo
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
