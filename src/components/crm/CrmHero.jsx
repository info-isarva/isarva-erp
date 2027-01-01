'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, RefreshCw, Headphones, ZoomIn, ArrowRight, FileText, Zap } from 'lucide-react';

export default function CrmHero({ onOpenDemoModal, onOpenBrochureModal, onOpenLightbox }) {
  return (
    <section id="overview" className="relative section-padding-sm overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#FAFDFF] to-white scroll-mt-20">
      {/* Exact Radial Dot Grid Background from Source */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#008cdb 0.75px, transparent 0.75px), radial-gradient(#008cdb 0.75px, #FAFDFF 0.75px)',
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px',
        }}
      />
      {/* Ambient Radial Lighting Accents */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[300px] bg-[#008CDB]/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-[400px] h-[300px] bg-[#0284C7]/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">

          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left w-full">

            {/* Live Indicator Eyebrow Tag with AOS Fade-Down */}
            <div
              data-aos="fade-down"
              data-aos-duration="600"
              className="inline-flex items-center gap-3 px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500/10 via-purple-500/10 to-orange-500/10 border border-sky-300/60 text-[#008CDB] font-bold text-xs sm:text-sm mb-6 shadow-2xs"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#008CDB] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#008CDB]" />
              </span>
              <Zap size={14} className="shrink-0 text-[#008CDB]" aria-hidden="true" />
              <span className="section-eyebrow text-left text-[#008CDB]">
                High-Velocity Sales &amp; Customer Intelligence Platform
              </span>
            </div>

            {/* Headline with Space Grotesk via @layer base and exact gradient */}
            <h1
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="700"
              className="mb-5 sm:mb-6 capitalize max-w-2xl w-full"
            >
              CRM That Runs Your{' '}
              <span className="bg-gradient-to-r from-[#008CDB] via-[#6366F1] to-[#0284C7] bg-clip-text text-transparent">
                Sales Pipeline Itself
              </span>
            </h1>

            {/* Paragraph with Inter via @layer base */}
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="700"
              className="mb-6 max-w-xl mx-auto lg:mx-0 w-full"
            >
              Capture leads from web and campaigns, manage visual Kanban deals, generate instant GST-compliant PDF quotations, and build lasting customer relationships—all in one unified cloud system.
            </p>

            {/* 4 Category Highlight Pills with AOS Stagger & Hover Micro-lift */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              data-aos-duration="700"
              className="flex flex-wrap gap-2 sm:gap-2.5 mb-8 justify-center lg:justify-start max-w-xl w-full"
            >
              <span
                data-aos="zoom-in"
                data-aos-delay="350"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs sm:text-sm font-semibold shadow-2xs hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200 cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-[#008CDB] shrink-0" />
                <span>Inbound Leads</span>
              </span>
              <span
                data-aos="zoom-in"
                data-aos-delay="400"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs sm:text-sm font-semibold shadow-2xs hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200 cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shrink-0" />
                <span>Visual Kanban</span>
              </span>
              <span
                data-aos="zoom-in"
                data-aos-delay="450"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs sm:text-sm font-semibold shadow-2xs hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200 cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
                <span>1-Click GST Quotes</span>
              </span>
              <span
                data-aos="zoom-in"
                data-aos-delay="500"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-semibold shadow-2xs hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200 cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                <span>Customer 360°</span>
              </span>
            </div>

            {/* Action Buttons with AOS Fade-Up */}
            <div
              data-aos="fade-up"
              data-aos-delay="450"
              data-aos-duration="700"
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 mb-5 sm:mb-6 w-full sm:w-auto"
            >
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

            {/* 3 Trust Cards with Individual Staggered AOS Fade-Up & Interactive Hover */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full self-stretch">
              <div
                data-aos="fade-up"
                data-aos-delay="500"
                data-aos-duration="600"
                className="w-full flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-sky-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100/80 text-[#008CDB] group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck size={22} className="text-[#008CDB]" />
                </div>
                <div className="leading-snug">
                  <span className="block text-sm sm:text-base font-bold text-gray-900">256-Bit SSL</span>
                  <span className="block text-xs sm:text-sm text-gray-500 font-medium">Bank-Grade</span>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="600"
                data-aos-duration="600"
                className="w-full flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-sky-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100/80 text-[#008CDB] group-hover:scale-110 transition-transform duration-300">
                  <RefreshCw size={20} className="text-[#008CDB]" />
                </div>
                <div className="leading-snug">
                  <span className="block text-sm sm:text-base font-bold text-gray-900">Real-Time</span>
                  <span className="block text-xs sm:text-sm text-gray-500 font-medium">Cloud Sync</span>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="700"
                data-aos-duration="600"
                className="w-full flex items-center text-left gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-sky-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100/80 text-[#008CDB] group-hover:scale-110 transition-transform duration-300">
                  <Headphones size={22} className="text-[#008CDB]" />
                </div>
                <div className="leading-snug">
                  <span className="block text-sm sm:text-base font-bold text-gray-900">24/7 Support</span>
                  <span className="block text-xs sm:text-sm text-gray-500 font-medium">Dedicated</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Column Graphic with AOS Fade-Left, Ambient Glow & Hover */}
          <div
            data-aos="fade-left"
            data-aos-delay="250"
            data-aos-duration="800"
            data-aos-easing="ease-out-cubic"
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div
              className="relative cursor-pointer group w-full max-w-[540px] animate-crm-float"
              onClick={() => onOpenLightbox('/images/crm/CRM-dashboard-v3.png', 'Isarva CRM Live Sales Dashboard')}
            >
              <div className="absolute inset-4 bg-gradient-to-tr from-[#008CDB]/25 via-[#0284C7]/20 to-sky-200/30 blur-3xl rounded-full pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity animate-crm-pulse-glow" />
              <div className="relative">
                <Image
                  src="/images/crm/CRM-dashboard-v3.png"
                  alt="Isarva CRM Live Sales Dashboard"
                  width={1007}
                  height={562}
                  sizes="(max-width: 1024px) 100vw, 760px"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-auto object-contain drop-shadow-[0_24px_60px_rgba(0,140,219,0.22)] transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <span className="px-4 py-2 rounded-xl bg-white/95 text-[#008CDB] text-xs font-bold shadow-lg border border-sky-100 inline-flex items-center gap-1.5">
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
