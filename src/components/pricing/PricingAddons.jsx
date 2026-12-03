'use client';

import React from 'react';
import { Store, FileCheck2, MessageCircle, DatabaseZap, GraduationCap, Fingerprint, ArrowRight, Plus } from 'lucide-react';
import { PRICING_ADDONS } from '../../lib/content/pricing';

const ICONS = { Store, FileCheck2, MessageCircle, DatabaseZap, GraduationCap, Fingerprint };

export default function PricingAddons({ onOpenModal }) {
  return (
    <section className="relative section-padding bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-mesh-green opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="site-container relative">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">Add-ons</span>
          <h2>Extend any plan when you need to</h2>
          <p>Pay only for the extras that fit your business. Add or remove them at any time.</p>
        </div>

        {/* Dashed borders + "+" badge signal optional extras (vs. the included panel above) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {PRICING_ADDONS.map((item, i) => {
            const Icon = ICONS[item.icon] || Store;
            return (
              <div
                key={item.title}
                className="group relative h-full rounded-2xl border-2 border-dashed border-slate-300 bg-white/80 backdrop-blur p-5 sm:p-6 text-center transition-all duration-300 hover:border-solid hover:border-brand-500 hover:bg-white hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 100}
              >
                <span
                  className="absolute top-5 right-5 flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-500 transition-colors group-hover:bg-brand-500 group-hover:text-white"
                  aria-hidden="true"
                >
                  <Plus size={14} strokeWidth={3} />
                </span>
                <span className="mx-auto flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-50 to-white border border-brand-100 text-brand-600 transition-colors group-hover:from-brand-500 group-hover:to-brand-700 group-hover:text-white group-hover:border-brand-500">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 sm:mt-5 px-6">{item.title}</h3>
                <p className="mt-1">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-10">
          <span className="text-sm text-slate-600">Need something not listed here?</span>
          <button type="button" className="btn-brand-outline" onClick={() => onOpenModal('demo', '')}>
            Talk to us about add-ons
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
