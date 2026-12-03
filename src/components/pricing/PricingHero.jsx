'use client';

import React from 'react';
import { ShieldCheck, BadgePercent, Headphones } from 'lucide-react';
import FlagIcon from '../FlagIcon';
import { renderTitleWithGradient } from '../../lib/render-title';
import { PRICING_CURRENCY, PRICING_PRODUCTS } from '../../lib/content/pricing';
import { getMaxYearlySaving } from './pricingTheme';

const REGIONS = [
  { code: 'IN', label: 'India (₹)' },
  { code: 'SA', label: 'Saudi Arabia (SAR)' }
];

const BADGES = [
  { icon: BadgePercent, label: 'No per-user penalty' },
  { icon: ShieldCheck, label: 'GST & ZATCA ready' },
  { icon: Headphones, label: 'Onboarding included' }
];

const pill = 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500';
const pillOn = `${pill} bg-brand-500 text-white`;
const pillSoft = `${pill} bg-brand-50 text-brand-700 ring-1 ring-brand-200`;
const pillOff = `${pill} text-slate-600 hover:text-slate-900 hover:bg-slate-100`;

export default function PricingHero({ countryCode, billing, onBillingChange, onSelectCountry }) {
  const saving = getMaxYearlySaving(PRICING_PRODUCTS, countryCode);
  const taxNote = (PRICING_CURRENCY[countryCode] || PRICING_CURRENCY.IN).taxNote;

  return (
    <section className="relative section-padding-sm bg-gradient-to-b from-brand-50 via-white to-white overflow-hidden">
      {/* Background: brand grid texture + soft glows */}
      <div className="absolute inset-0 bg-mesh-green opacity-60 pointer-events-none" aria-hidden="true" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-brand-200/50 blur-3xl pointer-events-none" aria-hidden="true" />
      {/* Side glows: fill the empty edges on wide screens with soft brand gradients */}
      <div className="absolute top-0 -left-40 w-1/3 h-full rounded-full bg-gradient-to-br from-brand-200/70 via-teal-100/60 to-transparent blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/4 -right-40 w-1/3 h-3/4 rounded-full bg-gradient-to-bl from-emerald-300/50 via-cyan-200/50 to-transparent blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="hidden lg:block absolute bottom-10 left-1/4 w-72 h-72 rounded-full bg-lime-100/50 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white pointer-events-none" aria-hidden="true" />

      <div className="site-container relative">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">Plans & Pricing</span>
          <h1>{renderTitleWithGradient('Simple pricing that grows with your business', 'grows with your business')}</h1>
          <p>
            Pick one product or run the full suite. Every plan includes onboarding, compliance updates and support —
            and you never pay more just because your team grows.
          </p>
        </div>

        {/* Control bar: billing period + region */}
        <div className="flex flex-col items-center mt-8" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-col lg:flex-row items-center gap-2 p-2 rounded-3xl lg:rounded-full bg-white/90 backdrop-blur border border-slate-200 card-shadow-faq-emerald">
            <div role="group" aria-label="Billing period" className="inline-flex gap-1">
              <button type="button" aria-pressed={billing === 'monthly'} onClick={() => onBillingChange('monthly')} className={billing === 'monthly' ? pillOn : pillOff}>
                Monthly
              </button>
              <button type="button" aria-pressed={billing === 'yearly'} onClick={() => onBillingChange('yearly')} className={billing === 'yearly' ? pillOn : pillOff}>
                Yearly
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${billing === 'yearly' ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand-700'}`}>
                  {saving > 0 ? `Save ${saving}%` : 'Best value'}
                </span>
              </button>
            </div>

            <span className="hidden lg:block w-px h-6 bg-slate-200" aria-hidden="true" />
            <span className="lg:hidden w-full h-px bg-slate-200" aria-hidden="true" />

            <div role="group" aria-label="Region and currency" className="inline-flex gap-1">
              {REGIONS.map((region) => (
                <button
                  key={region.code}
                  type="button"
                  aria-pressed={countryCode === region.code}
                  onClick={() => onSelectCountry({ code: region.code })}
                  className={countryCode === region.code ? pillSoft : pillOff}
                >
                  <FlagIcon country={region.code} className="w-5 h-3.5 rounded-sm" />
                  <span>{region.label}</span>
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs text-slate-500 mt-3">{taxNote}</span>
        </div>

        <ul className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8">
          {BADGES.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/80 border border-brand-100 text-xs sm:text-sm font-medium text-slate-700">
              <Icon size={14} className="text-brand-500 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
