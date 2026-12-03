'use client';

import React from 'react';
import { Store, FileCheck2, MessageCircle, DatabaseZap, GraduationCap, Fingerprint, ArrowRight } from 'lucide-react';
import { PRICING_ADDONS } from '../../lib/content/pricing';

const ICONS = { Store, FileCheck2, MessageCircle, DatabaseZap, GraduationCap, Fingerprint };

// Cards alternate green / blue accents. Static class strings only.
const TONES = [
  { circle: 'bg-brand-50 text-brand-600 group-hover:bg-brand-100', bar: 'bg-brand-500', card: 'card-shadow-emerald' },
  { circle: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100', bar: 'bg-blue-500', card: 'card-shadow-blue' }
];

const DOTS = Array.from({ length: 24 });

function DotGrid({ className }) {
  return (
    <span className={`grid grid-cols-6 gap-3.5 ${className}`}>
      {DOTS.map((_, i) => (
        <span key={i} className="w-1.5 h-1.5 rounded-full bg-brand-200" />
      ))}
    </span>
  );
}

export default function PricingAddons({ onOpenModal }) {
  return (
    <section className="relative section-padding bg-white overflow-clip">
      {/* Decorative mint corners + dot grids */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-brand-100/80 to-transparent" />
        <span className="absolute -bottom-40 -left-24 w-96 h-72 rounded-full bg-gradient-to-tr from-brand-200/70 to-transparent" />
        <span className="absolute -bottom-40 -right-24 w-96 h-72 rounded-full bg-gradient-to-tl from-brand-200/70 to-transparent" />
        <DotGrid className="hidden lg:grid absolute top-14 right-14" />
        <DotGrid className="hidden lg:grid absolute bottom-14 left-36" />
      </div>

      <div className="site-container relative">
        <div className="section-header" data-aos="fade-up">
          <span className="inline-flex items-center gap-4">
            <span className="w-16 sm:w-28 h-px bg-brand-400" aria-hidden="true" />
            <span className="px-4 py-1.5 rounded-full bg-brand-50">
              <span className="section-eyebrow">Add-ons</span>
            </span>
            <span className="w-16 sm:w-28 h-px bg-brand-400" aria-hidden="true" />
          </span>
          <h2>
            Extend any plan <span className="text-gradient-brand">when you need to</span>
          </h2>
          <p>Pay only for the extras that fit your business. Add or remove them at any time.</p>
        </div>

        {/* 2 → 3 → 6 across (6 only from xl; cards get too narrow at lg) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-5 xl:gap-4">
          {PRICING_ADDONS.map((item, i) => {
            const Icon = ICONS[item.icon] || Store;
            const tone = TONES[i % TONES.length];
            return (
              <div key={item.title} className="min-w-0" data-aos="fade-up" data-aos-delay={i * 60}>
                <div
                  className={`group flex flex-col items-center h-full rounded-2xl border border-slate-100 bg-white px-3 sm:px-4 pt-6 pb-5 text-center ${tone.card}`}
                >
                  <span
                    className={`flex items-center justify-center w-16 h-16 rounded-full shrink-0 transition-all duration-300 group-hover:scale-110 ${tone.circle}`}
                  >
                    <Icon size={28} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4">{item.title}</h3>
                  <p className="mt-2">{item.desc}</p>
                  <span className="flex justify-center mt-auto pt-5" aria-hidden="true">
                    <span className={`block w-12 h-0.5 rounded-full transition-all duration-300 group-hover:w-20 ${tone.bar}`} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-12">
          <span className="text-base font-medium text-slate-800">Need something not listed here?</span>
          <button type="button" className="btn-brand-primary" onClick={() => onOpenModal('demo', '')}>
            Talk to us about add-ons
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
