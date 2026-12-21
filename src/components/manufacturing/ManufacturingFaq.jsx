'use client';

import React, { useState, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useSyncedFaqHeights } from '../../hooks/useSyncedFaqHeights';

const MANUFACTURING_FAQS = [
  {
    q: 'How many BOM levels does ISARVA Manufacturing ERP support?',
    a: 'ISARVA ERP supports unlimited multi-level Bills of Materials (BOM). You can nest raw materials, sub-assemblies, packaging items, alternate substitutes, and standard wastage or scrap percentages—and automatically compute unit COGS before starting production.',
  },
  {
    q: 'Can we manage outsourced job-work and GST ITC-04 challans?',
    a: 'Yes. You can issue raw materials to external job-work vendors via GST-compliant Delivery Challans, track vendor-wise pending balances and 1-year statutory aging alerts, record partial receipts with processing bills, and generate ITC-04 reconciliation data directly inside Billing Software.',
  },
  {
    q: 'Does it support both Make-to-Order and batch/process manufacturing?',
    a: 'Yes. You can convert confirmed customer sales orders directly into Make-to-Order (MTO) manufacturing runs or schedule Make-to-Stock (MTS) and formula-based batch runs with recipe scaling, co-product yields, and expiry tracking.',
  },
  {
    q: 'How do Work Centres and Shop-Floor Job Cards work?',
    a: 'You can configure every machine, assembly bay, or workstation as a Work Centre with capacity and setup durations. Digital Job Cards let supervisors assign sequential or parallel operations, log machine run hours and downtime, and sync shift overtime directly with ISARVA HRMS.',
  },
  {
    q: 'Are batch, lot, and serial number traceability supported?',
    a: 'Yes. ISARVA tracks complete backward and forward genealogy from vendor GRN through Work-in-Progress (WIP) to customer dispatch—supporting FIFO/LIFO picking, barcode/QR labels, and shelf-life alerts across multiple plants and warehouses.',
  },
  {
    q: 'How does Quality Control prevent defective stock from shipping?',
    a: 'Configurable Quality Gates can be enforced at incoming raw material receipt, mid-process assembly, and final finished goods sign-off. Failed lots are automatically quarantined into scrap or rework orders so unapproved inventory can never be billed or dispatched.',
  },
  {
    q: 'Does it integrate with GST E-Invoicing, E-Way Bills, and Saudi ZATCA?',
    a: 'Yes. Because Manufacturing shares a single database with Billing Software, finished goods invoices automatically trigger sub-second GST IRN generation, Part A/B E-Way Bills in India, and ZATCA Phase 2 cryptographic clearance in Saudi Arabia.',
  },
  {
    q: 'How long does it take to migrate our BOMs and go live?',
    a: 'Most small and mid-sized plants go live in 2 to 4 weeks. Our implementation engineers import your existing item masters, multi-level BOMs, opening raw/WIP balances, and customer/vendor ledgers from Excel or Tally with zero operational downtime.',
  },
];

export default function ManufacturingFaq({ onOpenModal }) {
  const [openIndex, setOpenIndex] = useState(0);
  const gridRef = useRef(null);

  const toggleFaq = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  useSyncedFaqHeights(gridRef, MANUFACTURING_FAQS.length);

  const mid = Math.ceil(MANUFACTURING_FAQS.length / 2);
  const columns = [
    MANUFACTURING_FAQS.slice(0, mid).map((faq, index) => ({ faq, index })),
    MANUFACTURING_FAQS.slice(mid).map((faq, index) => ({ faq, index: mid + index })),
  ];

  return (
    <section id="faq" className="section-padding bg-white relative scroll-mt-20">
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">MANUFACTURING FAQ</span>
          <h2>Common Questions from Plant &amp; Operations Teams</h2>
          <p>
            Everything you need to know about BOM depth, subcontracting challans, shop-floor control, GST/ZATCA compliance, and migration.
          </p>
        </div>

        {/* 2-Column Ambient Glow Accordion Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start"
        >
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4 sm:gap-5 min-w-0">
              {col.map(({ faq, index }) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border bg-white transition-all duration-200 overflow-hidden card-shadow-faq-emerald ${
                      isOpen
                        ? 'is-open border-emerald-500 ring-1 ring-emerald-500/20'
                        : 'border-emerald-200/80'
                    }`}
                  >
                    <button
                      type="button"
                      data-faq-btn
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      className="w-full min-h-20 py-4 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-base lg:text-lg font-bold text-slate-900 leading-snug">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'bg-[#007a55] text-white rotate-180'
                            : 'bg-emerald-50 text-[#007a55]'
                        }`}
                      >
                        <ChevronDown size={18} />
                      </span>
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`faq-accordion ${isOpen ? 'is-open' : ''}`}
                    >
                      <div className="faq-accordion-inner">
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base text-slate-600 border-t border-slate-100 pt-3 leading-relaxed text-left">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom Consultation Banner */}
        <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60 border border-emerald-200/80 text-center card-shadow-emerald">
          <h3 className="mb-2">Planning a Multi-Stage or Job-Work Factory Rollout?</h3>
          <p className="max-w-xl mx-auto mb-6">
            Share your current BOM structure and dispatch volume—our manufacturing specialists will walk you through a tailored live demo.
          </p>
          <button
            type="button"
            onClick={() => onOpenModal('demo', 'Manufacturing ERP')}
            className="btn-brand-primary cursor-pointer"
          >
            <span>Book Your Manufacturing Demo</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
