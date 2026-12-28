'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { SectionHead } from '../billsoft/billing/shared';
import FaqJsonLd from '../FaqJsonLd';

// Answers use only what the Restaurant POS page and the product guide already say.
const faqsFor = (country) => {
  const saudi = country === 'SA';
  return [
    {
      q: 'What happens if the internet goes down during dinner?',
      a: 'You keep working. Cashiers can still take orders, split bills and print receipts. When the internet is back, everything is sent to your reports by itself.',
    },
    {
      q: 'Can we use the tablets and printers we already have?',
      a: 'Usually, yes. It opens in the browser on Android tablets, iPads, phones and Windows touch computers. It works with standard thermal receipt printers (ESC/POS), barcode scanners and cash drawers.',
    },
    {
      q: saudi ? 'Do orders from HungerStation, Jahez and Keeta come in directly?' : 'Do Swiggy and Zomato orders come in directly?',
      a: saudi
        ? 'Yes. They land on one screen together with orders from your own online menu, so nobody types them again.'
        : 'Yes. They land on one screen together with orders from your own online store, so nobody types them again.',
    },
    {
      q: saudi ? 'Are the bills ready for ZATCA?' : 'Are the bills ready for GST?',
      a: saudi
        ? 'Yes. It adds 15% VAT, prints the ZATCA QR code in Arabic and English, and our team helps you set up Phase 2.'
        : 'Yes. Every bill shows CGST and SGST, and the tax reports are ready for your accountant.',
    },
    saudi
      ? {
          q: 'Can staff use it in Arabic?',
          a: 'Yes. Billing, kitchen screens, reports and receipts all switch between Arabic and English.',
        }
      : {
          q: 'Can guests order from their own phone?',
          a: 'Yes. They scan the QR code on the table, open the menu and place the order themselves.',
        },
    {
      q: 'Can our own riders use it?',
      a: 'Yes. Riders sign in on their phone with a PIN, see their deliveries, mark them delivered and settle the cash they collected with your cashier.',
    },
    {
      q: 'What if a guest’s card is declined?',
      a: 'The bill stays open. Ask for a different card, or take cash. The bill closes only when the full amount is paid.',
    },
    {
      q: 'Can food and drinks print in different places?',
      a: 'Yes. Food goes to the kitchen and drinks go to the bar, on a printer or on a screen.',
    },
    {
      q: 'How do we put our menu in?',
      a: 'Start with the groups, such as starters or drinks. Then add the dishes with their prices, sizes and add-ons. When the menu is ready, it is sent to every till.',
    },
  ];
};

export default function RestaurantFaq({ country = 'IN' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding bg-amber-50">
      <FaqJsonLd faqs={faqsFor(country)} />
      <div className="site-container">
        <SectionHead
          label="FAQ"
          title="What Restaurants Ask"
          tagline="Short answers on internet, equipment, payments, delivery apps and tax."
        />

        <div className="mx-auto max-w-4xl border-t border-slate-300 text-left">
          {faqsFor(country).map(({ q, a }, i) => {
            const isOpen = i === openIndex;
            return (
              <div key={i} className="border-b border-slate-300">
                <h3>
                  <button
                    type="button"
                    id={`restaurant-faq-q${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`restaurant-faq-a${i}`}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className={`transition-colors duration-200 group-hover:text-brand-600 ${isOpen ? 'text-brand-600' : ''}`}>{q}</span>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-brand-500 text-white' : 'bg-white text-brand-600 group-hover:bg-brand-100'}`} aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div id={`restaurant-faq-a${i}`} role="region" aria-labelledby={`restaurant-faq-q${i}`} aria-hidden={!isOpen} className={`faq-accordion ${isOpen ? 'is-open' : ''}`}>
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
