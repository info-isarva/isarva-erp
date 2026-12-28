'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { SectionHead } from '../billsoft/billing/shared';
import FaqJsonLd from '../FaqJsonLd';

// Answers use only what isarvait.com and this page already say.
const faqsFor = (country) => {
  const saudi = country === 'SA';
  return [
    {
      q: 'What can we manage for our factory?',
      a: 'You can plan production, schedule jobs, track their progress, know what is in stock and on the floor, and understand the cost of each product.',
    },
    {
      q: 'Can we keep stock in more than one place?',
      a: 'Yes. Each branch and warehouse keeps its own stock. Material moves between them through a transfer that someone approves.',
    },
    {
      q: 'Can we see why a machine stopped?',
      a: 'Yes, with a shop-floor display. The operator chooses the reason, such as idle or breakdown, and can call a supervisor from the same screen.',
    },
    {
      q: 'Do we have to buy sensors and displays?',
      a: 'No. Stock, costing and billing work without them. Add displays, sensors or RFID readers only where they help you.',
    },
    {
      q: 'Can we replace our paper inspection forms?',
      a: 'Yes. Digital checklists cover the checks before production, during production and at the end.',
    },
    saudi
      ? {
          q: 'Are the invoices ready for ZATCA?',
          a: 'Yes. Billing Software adds 15% VAT and prints the ZATCA QR code on the invoice.',
        }
      : {
          q: 'Does it make e-invoices and E-Way Bills?',
          a: 'Yes. Both are prepared from the sales invoice in Billing Software, so nobody types the details again.',
        },
    {
      q: 'Can we start with only a few modules?',
      a: 'Yes. Start with what you need most, such as stock and billing, and add more later.',
    },
    {
      q: 'How do we get started?',
      a: 'First we learn how your factory works. Then we set up your accounts, approvals and user roles, bring over your records from spreadsheets, train each team, and stay with you when you go live.',
    },
  ];
};

export default function FactoryFaq({ country = 'IN' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding bg-stone-100">
      <FaqJsonLd faqs={faqsFor(country)} />
      <div className="site-container">
        <SectionHead
          label="FAQ"
          title="What Factories Ask"
          tagline="Short answers on stock, machines, quality, invoices and getting started."
        />

        <div className="mx-auto max-w-4xl border-t border-slate-300 text-left">
          {faqsFor(country).map(({ q, a }, i) => {
            const isOpen = i === openIndex;
            return (
              <div key={i} className="border-b border-slate-300">
                <h3>
                  <button
                    type="button"
                    id={`factory-faq-q${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`factory-faq-a${i}`}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className={`transition-colors duration-200 group-hover:text-brand-600 ${isOpen ? 'text-brand-600' : ''}`}>{q}</span>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-brand-500 text-white' : 'bg-white text-brand-600 group-hover:bg-brand-100'}`} aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div id={`factory-faq-a${i}`} role="region" aria-labelledby={`factory-faq-q${i}`} aria-hidden={!isOpen} className={`faq-accordion ${isOpen ? 'is-open' : ''}`}>
                  <div className="faq-accordion-inner">
                    <p className="max-w-3xl pb-6 pr-4 sm:pr-12">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
