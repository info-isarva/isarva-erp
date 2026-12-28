'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { SectionHead } from '../billsoft/billing/shared';
import FaqJsonLd from '../FaqJsonLd';

// Answers use only what the HRMS and Billing Software pages already say.
const faqsFor = (country) => {
  const saudi = country === 'SA';
  return [
    {
      q: 'Can it handle shifts that run past midnight?',
      a: 'Yes. You can plan rotating shifts around the clock, including nights, and set a night allowance that is added to the salary.',
    },
    {
      q: 'Does it work with our attendance machines?',
      a: 'It connects to fingerprint and face recognition machines. People who work away from the office can check in on the mobile app, which uses GPS to confirm they are at the right place.',
    },
    {
      q: 'How are overtime and compensatory offs worked out?',
      a: 'You set the overtime rates and comp-off rules once. Extra hours come from attendance and are added when salaries are worked out.',
    },
    {
      q: saudi ? 'Does it cover GOSI and WPS?' : 'Does it cover PF, ESI, professional tax and TDS?',
      a: saudi
        ? 'Yes. It works out GOSI contributions and prepares the salary file for the Wage Protection System (WPS).'
        : 'Yes. It works out PF, ESI, professional tax and monthly TDS, and prepares the PF file for upload.',
    },
    {
      q: 'Can our staff see their own payslips and apply for leave?',
      a: 'Yes. They can download payslips, apply for leave and check their attendance on the mobile app or the web, without asking HR.',
    },
    {
      q: 'How long does it take to move from Excel or our old software?',
      a: 'Most companies move in 2 to 5 working days. Our team brings over your employee list, past salary details and leave balances.',
    },
  ];
};

export default function BpoFaq({ country = 'IN' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding bg-white">
      <FaqJsonLd faqs={faqsFor(country)} />
      <div className="site-container">
        <SectionHead
          label="FAQ"
          title="What BPO Teams Ask"
          tagline="Short answers on shifts, attendance, payroll and getting started."
        />

        <div className="mx-auto max-w-4xl border-t border-slate-300 text-left">
          {faqsFor(country).map(({ q, a }, i) => {
            const isOpen = i === openIndex;
            return (
              <div key={i} className="border-b border-slate-300">
                <h3>
                  <button
                    type="button"
                    id={`bpo-faq-q${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`bpo-faq-a${i}`}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className={`transition-colors duration-200 group-hover:text-brand-600 ${isOpen ? 'text-brand-600' : ''}`}>{q}</span>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-brand-500 text-white' : 'bg-brand-50 text-brand-600 group-hover:bg-brand-100'}`} aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div id={`bpo-faq-a${i}`} role="region" aria-labelledby={`bpo-faq-q${i}`} aria-hidden={!isOpen} className={`faq-accordion ${isOpen ? 'is-open' : ''}`}>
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
