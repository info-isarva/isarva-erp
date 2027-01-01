'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { withSaudiCopy, SAUDI_WHY } from '../../lib/content/pos-saudi';

export default function PosWhyUs({ countryCode = 'IN' }) {
  const isSaudi = countryCode === 'SA';

  const cards = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      iconStyle: 'bg-gradient-to-br from-emerald-500/10 to-teal-500/10 text-emerald-600',
      tag: 'Zero Lag',
      title: 'Peak Rush Performance',
      description: 'Tested and battle-proven during peak dinner rushes with 100+ concurrent orders without freeze or sluggish screen transitions.',
      metric: 'Sub-second screen responsiveness',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 4.243a9 9 0 01-1.414-1.414m-1.414-1.414a9 9 0 010-12.728m0 0l2.829 2.829m-2.829-2.829L3 3m5.657 5.657a5 5 0 017.07 0" />
        </svg>
      ),
      iconStyle: 'bg-gradient-to-br from-blue-500/10 to-indigo-500/10 text-blue-600',
      tag: 'Offline First',
      title: '100% Offline Resilience',
      description: 'Never halt your cashiers when the router disconnects. Orders queue locally on device and sync automatically once Wi-Fi restores.',
      metric: 'Continuous receipt printing offline',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      iconStyle: 'bg-gradient-to-br from-purple-500/10 to-indigo-500/10 text-purple-600',
      tag: isSaudi ? 'ZATCA Phase 2' : 'GST Compliant',
      title: isSaudi ? 'ZATCA 15% VAT & Arabic RTL' : 'GST Tax Invoicing & Exports',
      description: isSaudi
        ? 'Built-in 15% VAT, official Phase 2 QR codes, tamper-proof audit trails, and right-to-left Arabic & English receipts ready for QuickBooks, Zoho Books & Excel.'
        : 'Automatic CGST, SGST, and IGST breakdowns, one-click bulk tax updates by category, and balanced exports ready for QuickBooks, Zoho Books & Excel.',
      metric: 'Audit-ready finance tax export',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      iconStyle: 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 text-amber-600',
      tag: 'Cost Control',
      title: 'Prep Yield & Loss Prevention',
      description: 'Calculate usable portions from bulk raw purchases, verify supplier deliveries against POs, and require manager approval for voids and discounts.',
      metric: 'Reduces food costs & till theft',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      iconStyle: 'bg-gradient-to-br from-teal-500/10 to-emerald-500/10 text-teal-600',
      tag: 'Scale Freely',
      title: 'Staff PINs, Time Clock & Branches',
      description: 'Manage 1 to 100+ outlets with custom staff roles, 4-digit PINs, shift clock-in/out attendance, automated SMS alerts, and one-click menu backups.',
      metric: 'Single consolidated owner login',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      iconStyle: 'bg-gradient-to-br from-rose-500/10 to-pink-500/10 text-rose-600',
      tag: 'Open Hardware',
      title: 'Zero Hardware Lock-In',
      description: 'Runs right in the browser on Android tablets, iPads, smartphones, Windows touch PCs, barcode scanners, and standard ESC/POS thermal printers.',
      metric: 'Use devices you already own',
    },
  ];

  return (
    <section id="why-us" className="section-padding bg-slate-50/70 scroll-mt-20">
      <div className="site-container">
        
        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="text-center mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 border border-emerald-300/60 text-[#059669] font-bold text-xs uppercase tracking-widest mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
            Why Choose ISARVA
          </div>
          <h2 className="mb-4 capitalize tracking-tight">
            Engineered for the Demands of{' '}
            <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
              Busy Kitchens
            </span>
          </h2>
          <p className="max-w-2xl mx-auto">
            {isSaudi
              ? 'Saudi restaurants open late, fill up at once and answer to ZATCA. ISARVA POS is built for that kind of evening.'
              : 'Traditional cash registers fail during dinner rush. ISARVA POS is built with modern cloud resilience to keep service swift and guests happy.'}
          </p>
        </div>

        {/* 6 Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {(isSaudi ? withSaudiCopy(cards, SAUDI_WHY) : cards).map((c, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 100 + 100}
              data-aos-duration="600"
              className="p-6 sm:p-7 rounded-2xl bg-white border border-gray-200/90 shadow-2xs hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group text-center"
            >
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-xl ${c.iconStyle} flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {c.icon}
                </div>
                <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200/80 mb-5">
                  {c.tag}
                </span>

                <h3 className="mb-3">
                  {c.title}
                </h3>

                <p className="mb-6">
                  {c.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-center">
                <span className="text-xs font-bold text-[#059669] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  {c.metric}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Regional Compliance, Payments & Delivery Spec Table (AEO + E-E-A-T + Official Citations) */}
        <div data-aos="fade-up" data-aos-duration="600" className="mt-12 lg:mt-16 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
          <div className="mb-5 text-center lg:text-left">
            <h3 className="mb-1.5">
              {isSaudi
                ? 'Saudi Arabia Compliance, Payment & Delivery Specifications'
                : 'India GST, Payment & Delivery Specifications'}
            </h3>
            <p className="text-sm text-slate-600">
              {isSaudi
                ? 'Key technical specifications configured specifically for restaurants, cafés, and multi-branch hospitality groups operating in the Kingdom of Saudi Arabia (SAR).'
                : 'Key technical specifications configured for restaurants, cafés, QSRs, and multi-outlet dining chains operating across India (INR).'}
            </p>
          </div>

          <p className="mt-2 text-[11px] font-medium text-slate-400 sm:hidden">
            Swipe left/right to view all columns &rarr;
          </p>
          <div className="overflow-x-auto">
            {isSaudi ? (
              <table className="w-full min-w-[520px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4 font-bold">Requirement</th>
                    <th className="py-3 pr-4 font-bold">Saudi Arabia (KSA) Configuration</th>
                    <th className="py-3 font-bold">Operational Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Tax &amp; e-Invoicing</td>
                    <td className="py-3 pr-4">15% VAT · ZATCA Phase 1 &amp; Phase 2 (Fatoora)</td>
                    <td className="py-3">Bilingual QR receipts, live invoice status queue &amp; retry handling</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Languages &amp; Layout</td>
                    <td className="py-3 pr-4">Arabic (RTL) &amp; English</td>
                    <td className="py-3">Switch cashier billing, KDS screens, reports &amp; receipts seamlessly</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Payments &amp; Currency</td>
                    <td className="py-3 pr-4">SAR · mada, Visa/Mastercard, Apple Pay, STC Pay</td>
                    <td className="py-3">Supports SoftPOS, gift cards, vouchers &amp; split checks by guest</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Aggregator Sync</td>
                    <td className="py-3 pr-4">HungerStation, Jahez &amp; Keeta</td>
                    <td className="py-3">Unified screen with separate app pricing &amp; SAR COD rider settlement</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Security &amp; Resilience</td>
                    <td className="py-3 pr-4">Offline-first · 4-digit staff PINs · 24/7 support</td>
                    <td className="py-3">Tested with 100+ concurrent peak-rush orders &amp; 1 to 100+ branches</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Accounting Exports</td>
                    <td className="py-3 pr-4">Zoho Books, QuickBooks &amp; Excel</td>
                    <td className="py-3">Ready-to-import 15% VAT journals &amp; food cost mapping</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <table className="w-full min-w-[520px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4 font-bold">Requirement</th>
                    <th className="py-3 pr-4 font-bold">India Configuration</th>
                    <th className="py-3 font-bold">Operational Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Tax Compliance</td>
                    <td className="py-3 pr-4">GST (CGST, SGST &amp; IGST)</td>
                    <td className="py-3">Automated tax breakdowns &amp; 1-click bulk updates by menu category</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Payments &amp; Currency</td>
                    <td className="py-3 pr-4">INR · Cash, UPI (GPay, PhonePe, Paytm), Cards</td>
                    <td className="py-3">Split checks by guest/amount, customer credit &amp; gift vouchers</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Delivery Channels</td>
                    <td className="py-3 pr-4">Swiggy, Zomato &amp; Direct Web Store</td>
                    <td className="py-3">Single order board with separate online pricing &amp; rider COD tracking</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Security &amp; Resilience</td>
                    <td className="py-3 pr-4">Offline-first · 4-digit staff PINs · 24/7 support</td>
                    <td className="py-3">Tested with 100+ concurrent peak-rush orders &amp; 1 to 100+ outlets</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-slate-900">Accounting Exports</td>
                    <td className="py-3 pr-4">Zoho Books, QuickBooks &amp; Excel</td>
                    <td className="py-3">Balanced GST, tender &amp; daily expense journals for audit prep</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              {isSaudi ? 'Official regulatory reference:' : 'Official regulatory references:'}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {isSaudi ? (
                <a
                  href="https://zatca.gov.sa/en/E-Invoicing/Pages/default.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#007a55] underline underline-offset-2 hover:text-[#005e41]"
                >
                  ZATCA e-Invoicing Portal (zatca.gov.sa) <ExternalLink size={11} aria-hidden="true" />
                </a>
              ) : (
                <>
                  <a
                    href="https://www.gst.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#007a55] underline underline-offset-2 hover:text-[#005e41]"
                  >
                    GST Portal (gst.gov.in) <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href="https://einvoice1.gst.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#007a55] underline underline-offset-2 hover:text-[#005e41]"
                  >
                    e-Invoice IRP (einvoice1.gst.gov.in) <ExternalLink size={11} aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
