'use client';

import React from 'react';
import { WifiOff, RefreshCw, Headphones, ZoomIn, ArrowRight, FileText, Zap } from 'lucide-react';

export default function PosHero({ countryCode = 'IN', onOpenDemoModal, onOpenBrochureModal, onOpenLightbox }) {
  const isSaudi = countryCode === 'SA';

  return (
    <section id="overview" className="relative section-padding-sm overflow-hidden bg-gradient-to-b from-[#ECFDF5] via-[#F7FEFA] to-white scroll-mt-20">
      {/* Exact Radial Dot Grid Background with Emerald Accent */}
      <div
        className="absolute inset-0 opacity-[0.32] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#059669 0.75px, transparent 0.75px), radial-gradient(#059669 0.75px, #F7FEFA 0.75px)',
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px',
        }}
      />
      {/* Ambient Radial Lighting Accents */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[300px] bg-[#059669]/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-[400px] h-[300px] bg-[#007a55]/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">

          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left w-full">

            {/* Live Indicator Eyebrow Tag */}
            <div data-aos="fade-down" data-aos-duration="600" className="inline-flex items-center gap-3 px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 border border-emerald-300/60 mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669]" />
              </span>
              <span className="section-eyebrow text-[#059669] inline-flex items-center gap-1.5">
                <Zap size={14} className="shrink-0" aria-hidden="true" />
                {isSaudi
                  ? 'Bilingual Restaurant Floor & ZATCA Cloud POS'
                  : 'All-in-One Restaurant Floor & GST Cloud POS'}
              </span>
            </div>

            {/* Headline with Space Grotesk via @layer base and emerald gradient */}
            <h1 data-aos="fade-up" data-aos-delay="100" data-aos-duration="700" className="mb-5 sm:mb-6 capitalize max-w-2xl w-full">
              Restaurant POS That Runs Your{' '}
              <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
                Floor &amp; Billing Itself
              </span>
            </h1>

            {/* Paragraph with Inter via @layer base */}
            <p data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" className="mb-6 max-w-xl mx-auto lg:mx-0 w-full">
              {isSaudi
                ? 'One connected bilingual (Arabic & English) system for Saudi restaurants and cafés: interactive dining table layouts, paperless kitchen display tickets, split billing, HungerStation/Jahez/Keeta sync, and ZATCA Phase 2 15% VAT e-invoicing.'
                : 'One connected system for modern Indian food businesses: interactive dining table layouts, paperless kitchen display tickets, split counter billing, Swiggy & Zomato sync, and GST-compliant invoicing.'}
            </p>

            {/* 4 Category Highlight Pills */}
            <div data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" className="flex flex-wrap gap-2 sm:gap-2.5 mb-8 justify-center lg:justify-start max-w-xl w-full">
              <span data-aos="zoom-in" data-aos-delay="350" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#059669] shrink-0" />
                <span>Live Floor Plan</span>
              </span>
              <span data-aos="zoom-in" data-aos-delay="400" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs sm:text-sm font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
                <span>{isSaudi ? 'Arabic & English (RTL)' : 'Touch Billing & Split'}</span>
              </span>
              <span data-aos="zoom-in" data-aos-delay="450" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#d97706] shrink-0" />
                <span>Kitchen Display (KDS)</span>
              </span>
              <span data-aos="zoom-in" data-aos-delay="500" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs sm:text-sm font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#7c3aed] shrink-0" />
                <span>{isSaudi ? 'ZATCA Phase 2 & 15% VAT Ready' : 'GST Ready (CGST / SGST / IGST)'}</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div data-aos="fade-up" data-aos-delay="450" data-aos-duration="700" className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 mb-5 sm:mb-6 w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="btn-brand-primary w-full sm:w-auto"
              >
                <span>Book a Free Demo</span>
                <ArrowRight size={17} className="shrink-0" />
              </button>
              <button
                type="button"
                onClick={onOpenBrochureModal}
                className="btn-brand-secondary w-full sm:w-auto"
              >
                <FileText size={17} className="text-[#FF6B12] shrink-0" />
                <span>Download Brochure</span>
              </button>
            </div>

            {/* 3 Trust Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full self-stretch">
              <div data-aos="fade-up" data-aos-delay="500" data-aos-duration="600" className="w-full flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#059669]">
                  <WifiOff size={22} className="text-[#059669]" />
                </div>
                <div className="leading-snug">
                  <span className="block text-sm sm:text-base font-bold text-gray-900">Offline-First</span>
                  <span className="block text-xs sm:text-sm text-gray-500 font-medium">Zero-Drop Billing</span>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="600" data-aos-duration="600" className="w-full flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#059669]">
                  <RefreshCw size={20} className="text-[#059669]" />
                </div>
                <div className="leading-snug">
                  <span className="block text-sm sm:text-base font-bold text-gray-900">Real-Time</span>
                  <span className="block text-xs sm:text-sm text-gray-500 font-medium">Floor &amp; KDS Sync</span>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="700" data-aos-duration="600" className="w-full flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#059669]">
                  <Headphones size={22} className="text-[#059669]" />
                </div>
                <div className="leading-snug">
                  <span className="block text-sm sm:text-base font-bold text-gray-900">24/7 Support</span>
                  <span className="block text-xs sm:text-sm text-gray-500 font-medium">Peak Hour SLA</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Column Graphic */}
          <div data-aos="fade-left" data-aos-delay="200" data-aos-duration="800" className="lg:col-span-5 flex items-center justify-center">
            <div
              className="relative cursor-pointer group w-full max-w-[540px]"
              onClick={() => onOpenLightbox('/images/pos/feature-floor-tables.png', 'ISARVA Restaurant POS Live Floor Plan')}
            >
              <div className="absolute inset-4 bg-gradient-to-tr from-[#059669]/25 via-[#007a55]/20 to-teal-200/30 blur-3xl rounded-full pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="relative rounded-2xl overflow-hidden border border-emerald-200/80 shadow-[0_24px_60px_rgba(5,150,105,0.22)] bg-slate-900">
                <img
                  src="/images/pos/feature-floor-tables.png"
                  alt="ISARVA Restaurant POS Live Floor Plan"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02] block"
                  onError={(e) => {
                    e.currentTarget.src = '/images/pos-card-preview.jpg';
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-black/20">
                  <span className="px-4 py-2 rounded-xl bg-white/95 text-[#059669] text-xs font-bold shadow-lg border border-emerald-100 inline-flex items-center gap-1.5">
                    <ZoomIn size={14} />
                    <span>Click to Enlarge</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
