'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, CircleCheck, Play, Rocket, ShieldCheck, Zap } from 'lucide-react';
import FlagIcon from '../FlagIcon';
import { PRICING_CURRENCY } from '../../lib/content/pricing';

// Slow ambient loops (skipped for prefers-reduced-motion)
const LOOP = { repeat: Infinity, ease: 'easeInOut' };

const REGIONS = [
  { code: 'IN', label: 'India', currency: '₹' },
  { code: 'SA', label: 'Saudi Arabia', currency: 'SAR' }
];

// Same trust claim the home page hero uses (src/components/Hero.jsx)
const TRUST = { IN: '1,000+ Businesses', SA: '500+ GCC Businesses' };

const regionBase =
  'inline-flex items-center gap-1.5 min-h-11 px-3 rounded-full text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500';
const regionOn = `${regionBase} bg-brand-50 text-brand-700 ring-1 ring-brand-200`;
const regionOff = `${regionBase} text-slate-600 hover:text-slate-900 hover:bg-slate-50`;

// One cell of the trust bar
function TrustItem({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3 min-h-11 text-left">
      <Icon size={26} className="text-white fill-brand-600 shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold text-slate-700">{children}</span>
    </div>
  );
}

export default function PricingHero({ countryCode, onSelectCountry, onOpenModal }) {
  const reduce = useReducedMotion();
  const taxNote = (PRICING_CURRENCY[countryCode] || PRICING_CURRENCY.IN).taxNote;

  return (
    <section className="relative pt-12 pb-10 lg:pt-16 lg:pb-14">
      <div className="absolute inset-0 -z-10 bg-white" aria-hidden="true" />
      {/* Soft mint circles in the corners (decorative) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-brand-50" />
        <span className="absolute -bottom-28 -left-32 w-72 h-72 rounded-full bg-brand-50" />
        <span className="hidden lg:block absolute -top-20 -right-40 w-72 h-72 rounded-full bg-brand-50" />
        <span className="absolute -bottom-36 -right-20 w-72 h-72 rounded-full bg-brand-50" />
      </div>

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT: copy + CTAs (centered below lg, left-aligned from lg) */}
          <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left lg:col-span-5 min-w-0">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-100" data-aos="fade-down">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-600 text-white" aria-hidden="true">
                <Zap size={12} className="fill-current" />
              </span>
              <span className="section-eyebrow">Flexible pricing</span>
            </span>

            <h1 className="mt-5" data-aos="fade-up" data-aos-delay="100">
              Simple pricing.{' '}
              <br />
              <span className="relative inline-block text-gradient-brand">
                Big value.
                {/* Hand-drawn accent under "Big" */}
                <svg
                  className="absolute -bottom-3 left-1 w-1/3 h-3 text-amber-400"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 9 Q50 1 98 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-lg" data-aos="fade-up" data-aos-delay="200">
              Powerful business software for every stage of growth. Pick one product or run the full suite — and never
              pay more just because your team grows.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-8" data-aos="fade-up" data-aos-delay="300">
              <button type="button" className="btn-brand-primary" onClick={() => onOpenModal('demo', '')}>
                Book a demo
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a
                href="#compare"
                className="group inline-flex items-center gap-3 min-h-11 text-sm font-bold text-slate-800 hover:text-brand-700 transition-colors"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white ring-4 ring-brand-100 text-brand-600 group-hover:ring-brand-200 transition-shadow">
                  <Play size={16} className="fill-current ml-0.5" aria-hidden="true" />
                </span>
                Compare plans
                <ChevronDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT: devices on the podium + tagline */}
          <div className="relative lg:col-span-7 w-full max-w-2xl mx-auto lg:max-w-none" data-aos="fade-left" data-aos-delay="100">
            {/* Big pale mint dome behind the devices (outer div positions; inner layer breathes) */}
            <div className="absolute -top-16 lg:-top-24 left-1/2 -translate-x-1/2 w-11/12 aspect-square pointer-events-none" aria-hidden="true">
              <motion.div
                className="w-full h-full rounded-full bg-gradient-to-b from-brand-100/80 via-brand-50/70 to-transparent"
                animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
                transition={{ ...LOOP, duration: 10 }}
              />
            </div>
            <span
              className="hidden xl:block absolute -top-2 left-1/2 -translate-x-1/2 z-10 text-3xl font-extrabold italic text-brand-700 -rotate-6 text-center whitespace-nowrap"
              aria-hidden="true"
            >
              Grow Smarter.
              <br />
              <span className="pl-10">Run Better.</span>
              <span className="block w-40 h-1 mt-2 mx-auto rounded-full bg-gradient-to-r from-brand-400 to-brand-700 -rotate-3" />
            </span>
            <motion.img
              src="/images/pricing-hero-devices.webp"
              alt="ISARVA ERP dashboard on a laptop with the restaurant POS tablet and receipt printer"
              width={1188}
              height={642}
              loading="eager"
              fetchPriority="high"
              className="relative w-full h-auto xl:mt-16"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ ...LOOP, duration: 6 }}
            />
          </div>
        </div>

        {/* Trust bar */}
        <div
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:items-center xl:justify-between gap-4 xl:gap-0 xl:divide-x xl:divide-slate-200 mt-10 lg:mt-12 p-5 xl:px-2 xl:py-4 rounded-3xl bg-white/95 backdrop-blur border border-white card-shadow-faq-emerald"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3 xl:px-4 2xl:px-6 text-left">
            <ShieldCheck size={34} className="text-white fill-brand-600 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-sm text-slate-600">Trusted by</span>
              <span className="block text-base font-bold text-slate-900">{TRUST[countryCode] || TRUST.IN}</span>
            </span>
          </div>

          <div role="group" aria-label="Region and currency" className="flex flex-wrap xl:flex-nowrap items-center gap-1 xl:px-3">
            {REGIONS.map((region) => (
              <button
                key={region.code}
                type="button"
                aria-pressed={countryCode === region.code}
                onClick={() => onSelectCountry({ code: region.code })}
                className={countryCode === region.code ? regionOn : regionOff}
              >
                <FlagIcon country={region.code} className="w-5 h-3.5 rounded-sm" />
                {region.label} ({region.currency})
              </button>
            ))}
          </div>

          <div className="xl:px-4 2xl:px-6">
            <TrustItem icon={CircleCheck}>{taxNote}</TrustItem>
          </div>
          <div className="xl:px-4 2xl:px-6">
            <TrustItem icon={ShieldCheck}>GST &amp; ZATCA Ready</TrustItem>
          </div>
          <div className="xl:px-4 2xl:px-6">
            <TrustItem icon={Rocket}>Onboarding Included</TrustItem>
          </div>
        </div>
      </div>
    </section>
  );
}
