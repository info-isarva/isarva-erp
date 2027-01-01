'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { SystemPuzzle } from './WhyUsVisuals';

export default function WhyUsHero({ onOpenModal }) {
  const scrollToComparison = (e) => {
    e.preventDefault();
    const elem = document.getElementById('erp-comparison');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e8f6f0] via-[#f1faf5] to-white section-padding-sm">
      {/* Background Radial Glow & Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-emerald-200/40 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] bg-teal-200/30 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #007a55 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <div data-aos="fade-down" data-aos-duration="600" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[#007a55]">
              <span className="w-2 h-2 rounded-full bg-[#007a55] animate-pulse" />
              <span className="section-eyebrow text-[#007a55] tracking-wider">
                WHY CHOOSE ISARVA ERP
              </span>
            </div>

            {/* Space Grotesk h1 - uses global base styling */}
            <h1 data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
              Why Choose ISARVA ERP for{' '}
              <span className="text-[#007a55]">
                Business in India &amp; Saudi Arabia
              </span>
            </h1>

            {/* Standard Paragraph */}
            <p data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" className="max-w-2xl mx-auto lg:mx-0">
              <strong>Engineered for modern enterprises that refuse to settle.</strong>{' '}
              Tired of fragmented SaaS tools, rigid legacy ERP architectures, and exorbitant per-user pricing?
              ISARVA ERP unites operational intelligence, real-time inventory, human capital, and statutory compliance
              across India and Saudi Arabia into a single, cohesive business core.
            </p>

            {/* Action CTAs */}
            <div data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenModal?.('demo', 'Why Choose ISARVA')}
                className="btn-brand-primary w-full sm:w-auto"
              >
                <span>Book a 1-on-1 Consultation</span>
                <ArrowRight size={17} className="shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToComparison}
                className="btn-brand-secondary w-full sm:w-auto"
              >
                <span>Compare with Legacy ERPs</span>
              </button>
            </div>

            {/* Value Checkpoints Strip */}
            <div data-aos="fade-up" data-aos-delay="400" data-aos-duration="700" className="pt-4 border-t border-emerald-100 w-full flex justify-center lg:justify-start">
              <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-5">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4 text-[#007a55] shrink-0" />
                  <span>Zero Per-User Penalty</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 whitespace-nowrap">
                  <ShieldCheck className="w-4 h-4 text-[#007a55] shrink-0" />
                  <span>GST &amp; ZATCA Phase 2</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 whitespace-nowrap">
                  <Zap className="w-4 h-4 text-[#007a55] shrink-0" />
                  <span>2-4 Weeks Rapid Go-Live</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Puzzle Picture */}
          <div data-aos="fade-up" data-aos-delay="150" data-aos-duration="800" className="lg:col-span-5">
            <SystemPuzzle />
          </div>
        </div>
      </div>
    </section>
  );
}
