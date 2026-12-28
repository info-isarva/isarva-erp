'use client';

import React, { useState, useRef } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useSyncedFaqHeights } from '../../hooks/useSyncedFaqHeights';
import FaqJsonLd from '../FaqJsonLd';

export default function PosFaq({ countryCode = 'IN', onOpenDemoModal }) {
  const isSaudi = countryCode === 'SA';
  const [openIndex, setOpenIndex] = useState(0);
  const gridRef = useRef(null);

  const faqs = isSaudi
    ? [
        {
          q: 'Is ISARVA Restaurant POS compliant with ZATCA Phase 2 (15% VAT) in Saudi Arabia?',
          a: 'Yes. It calculates 15% VAT automatically, generates ZATCA-compliant QR receipts in Arabic and English, supports Phase 2 onboarding with our support team, and includes a live invoice status queue to monitor and retry submissions.',
        },
        {
          q: 'Does it integrate with HungerStation, Jahez, and Keeta?',
          a: 'Yes. Orders from HungerStation, Jahez, Keeta, and your direct online menu land on one screen so your team can accept, fire to the kitchen, and track driver handoff without re-typing.',
        },
        {
          q: 'Is the full POS available in Arabic and English?',
          a: 'Yes. Every screen — from cashier billing and kitchen displays to manager reports and customer receipts — switches seamlessly between Arabic (right-to-left) and English.',
        },
        {
          q: 'Can we export accounts to Zoho Books or QuickBooks, and manage our own delivery riders?',
          a: 'Yes. You can export ready-to-import journals for Zoho Books, QuickBooks, and Excel, and your own drivers get a simple PIN-protected mobile screen to track deliveries and reconcile COD cash in SAR.',
        },
        {
          q: 'Can I customize dining areas, move tables, or merge group bills?',
          a: 'Yes. Design visual layouts for Main Hall, Family, Outdoor Patio, and VIP rooms with live color status. Move active orders with one-tap Change Table, merge multiple tables onto one bill, and view all unpaid bills in one place.',
        },
        {
          q: 'What happens if the internet or Wi-Fi drops during a busy service?',
          a: 'ISARVA POS operates offline-first. If internet drops mid-shift, your cashiers can continue taking orders, splitting bills, and printing receipts locally. Once connectivity restores, all shift data automatically syncs to cloud reports.',
        },
        {
          q: 'Does it support Drive-Thru, Quick Serve, Barcode scanning, and Guest QR table ordering?',
          a: 'Yes. Record vehicle plate and phone numbers in Drive-Thru, run fast counter billing in Quick Serve mode, scan packaged items with a barcode scanner, and let seated guests order directly from their phone via table QR codes.',
        },
        {
          q: 'What hardware and receipt printers are supported?',
          a: 'ISARVA POS runs right in the browser on Android tablets, Apple iPads, smartphones, and Windows touch PCs — with standard ESC/POS thermal receipt printers (USB, LAN, Bluetooth, or Wi-Fi), barcode scanners, and cash drawers.',
        },
      ]
    : [
        {
          q: 'Does ISARVA Restaurant POS support Indian GST invoicing?',
          a: 'Yes. It generates full GST-compliant restaurant bills and tax reports with automatic CGST, SGST, and IGST breakdowns, plus one-click bulk tax updates by category.',
        },
        {
          q: 'Does it integrate with Swiggy and Zomato?',
          a: 'Yes. Orders from Swiggy, Zomato, and your direct online store land on one unified order board so your kitchen starts cooking immediately without re-typing tickets.',
        },
        {
          q: 'Can we export accounts to Zoho Books or QuickBooks?',
          a: 'Yes. You can map your sales, GST, expenses, and payment tenders and export balanced journals directly for Zoho Books, QuickBooks, and Excel.',
        },
        {
          q: 'Can I manage my own delivery drivers and Cash-on-Delivery (COD)?',
          a: 'Yes. Your drivers get a simple PIN-protected mobile screen to track deliveries and reconcile collected COD cash with your cashier.',
        },
        {
          q: 'Can I customize dining areas, move tables, or merge group bills?',
          a: 'Yes. Design visual layouts for Main Hall, Family, Outdoor Patio, and VIP rooms with live color status. Move active orders with one-tap Change Table, merge multiple tables onto one bill, and view all unpaid bills in one place.',
        },
        {
          q: 'What happens if the internet or Wi-Fi drops during a busy service?',
          a: 'ISARVA POS operates offline-first. If internet drops mid-shift, your cashiers can continue taking orders, splitting bills, and printing receipts locally. Once connectivity restores, all shift data automatically syncs to cloud reports.',
        },
        {
          q: 'Does it support Drive-Thru, Quick Serve, Barcode scanning, and Guest QR table ordering?',
          a: 'Yes. Record vehicle plate and phone numbers in Drive-Thru, run fast counter billing in Quick Serve mode, scan packaged items with a barcode scanner, and let seated guests order directly from their phone via table QR codes.',
        },
        {
          q: 'What hardware and receipt printers are supported?',
          a: 'ISARVA POS runs right in the browser on Android tablets, Apple iPads, smartphones, and Windows touch PCs — with standard ESC/POS thermal receipt printers (USB, LAN, Bluetooth, or Wi-Fi), barcode scanners, and cash drawers.',
        },
      ];

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  useSyncedFaqHeights(gridRef, faqs.length);

  const mid = Math.ceil(faqs.length / 2);
  const columns = [
    faqs.slice(0, mid).map((faq, i) => ({ faq, idx: i })),
    faqs.slice(mid).map((faq, i) => ({ faq, idx: mid + i })),
  ];

  return (
    <section id="faq" className="section-padding bg-slate-50/70 scroll-mt-20">
      <FaqJsonLd faqs={faqs} />
      <div className="site-container">

        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="section-header max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="section-eyebrow mb-3">
            Got Questions?
          </div>

          <h2 className="mb-4 capitalize">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="max-w-2xl mx-auto">
            {isSaudi
              ? 'Clear answers regarding restaurant floor setup, offline reliability, ZATCA Phase 2 compliance, Arabic RTL, and hardware compatibility.'
              : 'Clear answers regarding restaurant floor setup, offline reliability, GST compliance, Swiggy & Zomato sync, and hardware compatibility.'}
          </p>
        </div>

        {/* FAQ Accordion List — 2 Independent Columns on Desktop */}
        <div ref={gridRef} data-aos="fade-up" data-aos-delay="100" data-aos-duration="700" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4 sm:gap-5 min-w-0">
              {col.map(({ faq, idx }) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                      ? 'card-shadow-emerald border-[#007a55] ring-1 ring-[#007a55]/20'
                      : 'border-emerald-200/80 shadow-[0_6px_20px_rgba(0,122,85,0.09)] hover:border-emerald-300 hover:shadow-[0_10px_28px_rgba(0,122,85,0.16)]'
                      }`}
                  >
                    <button
                      type="button"
                      data-faq-btn
                      onClick={() => toggleFaq(idx)}
                      className="w-full min-h-20 md:min-h-24 flex items-center justify-between gap-4 py-3.5 lg:py-4 px-5 sm:px-6 text-left cursor-pointer hover:bg-slate-50/60 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base lg:text-lg font-bold text-slate-900 leading-snug">
                        {faq.q}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                          }`}
                      >
                        <ChevronDown size={18} />
                      </div>
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`faq-accordion ${isOpen ? 'is-open' : ''}`}
                    >
                      <div className="faq-accordion-inner">
                        <div className="px-5 sm:px-6 pb-6 pt-3 text-slate-600 text-sm sm:text-base border-t border-gray-100">
                          <p>
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div data-aos="fade-up" data-aos-delay="150" data-aos-duration="600" className="mt-10 sm:mt-12 text-center px-4">
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="btn-brand-primary"
          >
            <span>Still have questions? Book a live demo</span>
            <ArrowRight size={17} className="shrink-0" />
          </button>
        </div>

      </div>
    </section>
  );
}
