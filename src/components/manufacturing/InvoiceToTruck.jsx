'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// The example order from the cost section. `stamps` appear on the invoice as the steps go by
const COUNTRY = {
  IN: {
    title: 'From Invoice to Truck, Without Retyping',
    tagline: 'Make the sales invoice once. The e-invoice and the E-Way Bill are prepared from the same details.',
    rows: [['500 chairs', '₹1,300 each'], ['Total before tax', '₹6,50,000'], ['GST', 'Added for you']],
    steps: [
      ['Sales invoice', 'Customer, chairs, price and GST.'],
      ['E-invoice', 'The IRN is created from the invoice and saved with it.'],
      ['E-Way Bill', 'Prepared from the same invoice, with its validity shown.'],
      ['Vehicle details', 'If the truck changes, update the number on the E-Way Bill.'],
    ],
    stamps: ['IRN', 'E-Way Bill'],
  },
  SA: {
    title: 'From Invoice to Truck, Ready for ZATCA',
    tagline: 'Make the sales invoice once, with VAT added and the ZATCA QR code printed on it.',
    rows: [['500 chairs', 'SAR 116 each'], ['Total before tax', 'SAR 58,000'], ['VAT 15%', 'SAR 8,700']],
    steps: [
      ['Sales invoice', 'Customer, chairs and price.'],
      ['VAT', '15% is added for you.'],
      ['ZATCA QR code', 'Printed on the invoice.'],
      ['Stock and accounts', 'Both are updated from the same invoice.'],
    ],
    stamps: ['VAT', 'QR code'],
  },
};
const LAST = 3;

const LINKS = [
  ['Billing Software', 'Invoices, payments, stock transfers and accounts.', '/billsoft'],
  ['HRMS', 'Attendance, overtime and salaries for your factory team.', '/hrms'],
  ['CRM', 'Enquiries and follow-ups, before they become orders.', '/crm'],
];

function Truck({ ready }) {
  return (
    <svg viewBox="0 0 300 130" className="block h-auto w-full max-w-sm" aria-hidden="true">
      <rect y="120" width="300" height="6" rx="3" fill="#cbd5e1" />
      <g style={{ transform: `translateX(${ready ? 46 : 0}px)`, transition: 'transform 1200ms cubic-bezier(0.45, 0, 0.25, 1)' }}>
        <rect x="6" y="22" width="152" height="78" rx="6" fill="#f97316" />
        <rect x="20" y="38" width="124" height="32" rx="5" fill="#ffffff" />
        <text x="82" y="60" textAnchor="middle" fontSize="19" fontWeight="700" fill="#c2410c">500 chairs</text>
        <path d="M158 44 h36 q8 0 12 8 l20 30 v18 h-68 z" fill="#2563eb" />
        <path d="M170 54 h22 l16 26 h-38 z" fill="#dbeafe" />
        {[44, 120, 196].map((x) => (
          <React.Fragment key={x}>
            <circle cx={x} cy="104" r="16" fill="#475569" />
            <circle cx={x} cy="104" r="6" fill="#e2e8f0" />
          </React.Fragment>
        ))}
      </g>
    </svg>
  );
}

export default function InvoiceToTruck({ country = 'IN' }) {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [auto, setAuto] = useState(0);
  const [picked, setPicked] = useState(null);
  const step = picked ?? (reduced ? LAST : auto);
  const { title, tagline, rows, steps, stamps } = COUNTRY[country] || COUNTRY.IN;

  useEffect(() => {
    if (!playing || picked !== null) return undefined;
    const timer = setTimeout(() => setAuto(auto === LAST ? 0 : auto + 1), auto === LAST ? 4500 : 2400);
    return () => clearTimeout(timer);
  }, [playing, picked, auto]);

  return (
    <section id="invoice" className="section-padding scroll-mt-16 bg-white">
      <div className="site-container" ref={ref}>
        <SectionHead label="Billing and Dispatch" title={title} tagline={tagline} />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 text-left lg:grid-cols-2 lg:gap-16">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-4 rounded-lg border-2 border-slate-200 bg-white p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xl font-bold text-brand-600">Sales Invoice</span>
                <span className="text-sm text-slate-600">Example</span>
              </div>
              <dl className="mt-3">
                {rows.map(([name, value], i) => (
                  <div key={name} className={`flex justify-between gap-4 border-t border-dashed border-slate-300 py-2.5 transition-opacity duration-500 ${i === 2 && country === 'SA' && step < 1 ? 'opacity-0' : ''}`}>
                    <dt className="text-slate-700">{name}</dt>
                    <dd className="font-semibold tabular-nums text-slate-900">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex gap-3">
                {stamps.map((stamp, i) => (
                  <span key={stamp} className={`rounded-md border-2 border-emerald-700 px-3 py-1 text-sm font-bold text-emerald-700 transition-opacity duration-500 ${step >= i + 1 ? 'opacity-100' : 'opacity-0'}`}>
                    {stamp} ✓
                  </span>
                ))}
              </div>
            </div>
            <Truck ready={step === LAST} />
          </div>

          <ol>
            {steps.map(([name, text], i) => (
              <li key={name}>
                <button type="button" aria-pressed={step === i} onClick={() => setPicked(i)} className="flex w-full gap-4 py-3 text-left">
                  <span className={`text-2xl font-bold tabular-nums transition-colors duration-300 ${i <= step ? 'text-orange-700' : 'text-slate-500'}`}>{i + 1}</span>
                  <span>
                    <span className="block text-lg font-semibold text-slate-900">{name}</span>
                    <span className="block text-slate-700">{text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 border-t border-slate-200 pt-8 text-left md:grid-cols-3 md:gap-10">
          {LINKS.map(([name, text, href]) => (
            <li key={name}>
              <h3 className="mb-1">
                <Link href={href} className="inline-flex items-center gap-2 hover:text-brand-600">
                  {name}
                  <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
                </Link>
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
