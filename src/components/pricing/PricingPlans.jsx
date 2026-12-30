'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check, ArrowRight, Star, LayoutGrid, ShieldCheck, Percent, Headset, Rocket } from 'lucide-react';
import { SUITE_BUNDLE, PRICING_CURRENCY } from '../../lib/content/pricing';
import { MODULE_THEME, getDisplayPrice, getMaxYearlySaving } from './pricingTheme';
import BillingSwitch from './BillingSwitch';

// Full Suite card styling (brand green). Static class strings only.
const SUITE_THEME = {
  icon: LayoutGrid,
  chip: 'bg-brand-50 text-brand-600',
  text: 'text-brand-600',
  card: 'card-shadow-emerald border-brand-200',
  tint: 'bg-gradient-to-b from-brand-100 to-white',
  radio: 'border-brand-600 bg-brand-600 text-white',
  tab: 'bg-brand-600 text-white border-brand-600',
  ring: 'ring-2 ring-brand-500/50',
  // Same brand-green gradient as btn-brand-primary, but the module-button padding so heights match the other cards
  btn: 'btn-pos'
};

// 3D art per card (generated, transparent webp)
const PLAN_ART = {
  pos: { src: '/images/pricing-plan-pos.webp', w: 374, h: 385, alt: 'POS billing screen showing food pictures' },
  billsoft: { src: '/images/pricing-plan-billsoft.webp', w: 295, h: 320, alt: 'Invoice with a blue tick mark' },
  hrms: { src: '/images/pricing-plan-hrms.webp', w: 610, h: 418, alt: 'Three smiling office employees' },
  crm: { src: '/images/pricing-plan-crm.webp', w: 319, h: 345, alt: 'Orange bar chart with a rising arrow' },
  suite: { src: '/images/pricing-plan-suite.webp', w: 258, h: 315, alt: 'Stacked green blocks joined into one system' }
};

const TRUST = { IN: '1,000+ Businesses', SA: '500+ GCC Businesses' };
const EASE = [0.22, 1, 0.36, 1];
const DOTS = Array.from({ length: 20 });

// On 5-across (xl) every card shares two grid rows: header (art + name) and the rest.
// Each level re-uses the parent's rows via subgrid, so all prices start on one line.
const SUBGRID = 'xl:row-span-2 xl:grid xl:grid-rows-subgrid xl:gap-y-0';

function PlanCard({ name, subtitle, href, linkLabel, features, price, billing, theme, art, wide, popular, onCta, index }) {
  const reduce = useReducedMotion();
  const Icon = theme.icon;

  return (
    // Motion lives on this wrapper: .card-shadow-* sets `transition: all` + a hover transform with !important,
    // which would fight framer-motion's inline transforms if both were on one element.
    <motion.div
      className={`relative h-full min-w-0 ${SUBGRID} ${wide ? 'sm:col-span-2 xl:col-span-1' : ''}`}
      initial={reduce ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
    >
      {popular && (
        <span
          className={`absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${theme.tab}`}
        >
          <Star size={12} className="fill-current" aria-hidden="true" />
          Most popular
        </span>
      )}

      <div
        className={`relative flex flex-col h-full rounded-3xl border bg-white overflow-hidden text-left ${SUBGRID} ${theme.card} ${
          popular ? theme.ring : ''
        }`}
      >
        <div
          className={`flex flex-col flex-1 p-6 pt-0 ${SUBGRID} ${
            wide ? 'sm:grid sm:grid-cols-2 sm:gap-x-10 sm:items-start xl:grid-cols-1 xl:items-stretch' : ''
          }`}
        >
          {/* Header: tinted art band + name */}
          <div>
            <div className={`relative h-36 -mx-6 mb-5 overflow-hidden ${theme.tint}`}>
              <span className={`absolute top-5 left-5 z-10 flex items-center justify-center w-11 h-11 rounded-xl bg-white ring-1 ring-slate-100 ${theme.text}`}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <motion.img
                src={art.src}
                alt={art.alt}
                width={art.w}
                height={art.h}
                loading="lazy"
                className="absolute right-4 bottom-3 h-28 w-auto max-w-44 object-contain object-bottom"
                initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={reduce ? undefined : { y: -4, rotate: -2 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.15 + index * 0.08 }}
              />
              {/* Soft wave into the white card body */}
              <svg className="absolute inset-x-0 -bottom-px w-full h-8 fill-white" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 40 V22 Q100 0 200 18 T400 14 V40 Z" />
              </svg>
            </div>

            <h3>{name}</h3>
            <span className="block mt-1 text-sm text-slate-500">{subtitle}</span>
          </div>

          <div className="flex flex-col flex-1">
            {/* Price: module-coloured; slides when billing changes */}
            <div className="relative mt-5 min-h-16" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={price ? `${billing}-${price.amount}` : 'on-request'}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {price ? (
                    <div className="flex items-start gap-1.5">
                      <span className={`mt-1 text-xl font-bold ${theme.text}`}>{price.symbol}</span>
                      <span className={`text-5xl font-extrabold tracking-tight ${theme.text}`}>{price.value}</span>
                      <span className="flex flex-col mt-1 text-xs text-slate-500">
                        {price.was && <span className="font-semibold text-slate-400 line-through">{price.was}</span>}
                        <span>{price.suffix}</span>
                      </span>
                    </div>
                  ) : (
                    <span className={`block text-3xl font-extrabold tracking-tight ${theme.text}`}>On request</span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              {features.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${theme.radio}`}>
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-center gap-3 mt-auto pt-7">
              <button type="button" className={theme.btn} onClick={onCta}>
                {price ? 'Get started' : 'Book a demo'}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              {href && (
                <Link
                  href={href}
                  className={`group inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-slate-700 hover:underline transition-colors`}
                >
                  {linkLabel || `Explore ${name}`}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PricingPlans({ products, countryCode, billing, onBillingChange, onOpenModal }) {
  const saving = getMaxYearlySaving(products, countryCode);
  const taxNote = (PRICING_CURRENCY[countryCode] || PRICING_CURRENCY.IN).taxNote;

  const trust = [
    { icon: ShieldCheck, label: `Trusted by ${TRUST[countryCode] || TRUST.IN}` },
    { icon: Percent, label: taxNote },
    { icon: Rocket, label: 'Onboarding included' },
    { icon: Headset, label: 'Local support' }
  ];

  return (
    <section id="plans" className="relative section-padding">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-emerald-50/50 to-brand-50/40" aria-hidden="true" />
      {/* Decorative corners: mint waves + dot grids */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-gradient-to-br from-brand-100/80 to-transparent" />
        <span className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-gradient-to-tr from-brand-500/70 via-brand-200/50 to-transparent" />
        <span className="absolute top-1/3 -right-48 w-96 h-96 rounded-full bg-gradient-to-bl from-brand-100/80 to-transparent" />
        <span className="hidden lg:grid absolute top-16 right-16 grid-cols-5 gap-4">
          {DOTS.map((_, i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300/70" />
          ))}
        </span>
        <span className="hidden lg:grid absolute bottom-16 right-16 grid-cols-5 gap-4">
          {DOTS.map((_, i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300/70" />
          ))}
        </span>
      </div>

      <div className="site-container relative z-10">
        <div className="section-header" data-aos="fade-up">
          <span className="inline-flex items-center gap-3">
            <span className="w-6 h-px bg-brand-500" aria-hidden="true" />
            <span className="section-eyebrow">Our pricing plans</span>
            <span className="w-6 h-px bg-brand-500" aria-hidden="true" />
          </span>
          <h2>
            Find the right plan for{' '}
            <br className="hidden sm:block" />
            <span className="relative inline-block text-gradient-brand">
              your business
              <svg
                className="absolute -bottom-2 inset-x-0 w-full h-3 text-amber-400"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M3 9 Q100 1 197 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p>Pick a plan that fits your needs — from a single product to our complete ERP suite.</p>
        </div>

        <div className="flex justify-center -mt-2 mb-14" data-aos="fade-up" data-aos-delay="100">
          <BillingSwitch billing={billing} onChange={onBillingChange} saving={saving} />
        </div>

        {/* 1 col → 2 cols (Full Suite spans the full row) → 5 cols on wide screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-x-6 gap-y-8 xl:gap-x-4 items-stretch max-w-lg sm:max-w-none mx-auto">
          {products.map((product, i) => {
            const price = getDisplayPrice(product.price, countryCode, billing);
            return (
              <PlanCard
                key={product.id}
                name={product.name}
                subtitle={product.subtitle}
                href={product.href}
                features={product.features}
                price={price}
                billing={billing}
                theme={MODULE_THEME[product.id]}
                art={PLAN_ART[product.id]}
                popular={product.popular}
                onCta={() => onOpenModal(price ? 'started' : 'demo', product.lead)}
                index={i}
              />
            );
          })}
          <PlanCard
            name={SUITE_BUNDLE.name}
            subtitle={SUITE_BUNDLE.subtitle}
            href="#compare"
            linkLabel="Compare all plans"
            features={SUITE_BUNDLE.features}
            price={getDisplayPrice(SUITE_BUNDLE.price, countryCode, billing)}
            billing={billing}
            theme={SUITE_THEME}
            art={PLAN_ART.suite}
            wide
            onCta={() => onOpenModal('demo', '')}
            index={products.length}
          />
        </div>

        {/* Reassurance strip */}
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-center lg:divide-x lg:divide-slate-200 gap-4 lg:gap-0 w-fit max-w-full mx-auto mt-14 px-6 py-4 rounded-3xl lg:rounded-full bg-white/80 backdrop-blur border border-white card-shadow-faq-emerald"
          data-aos="fade-up"
        >
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 lg:px-7 text-sm font-semibold text-slate-700">
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-brand-50 text-brand-600 shrink-0">
                <Icon size={18} aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
