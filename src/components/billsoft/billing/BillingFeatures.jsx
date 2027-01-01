'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LazyVisual, Reveal, SectionHead } from './shared';
import {
  AssistantVisual,
  BarcodeVisual,
  EInvoiceVisual,
  SupplierPortalVisual,
  BranchVisual,
  EmailVisual,
  LanguageVisual,
  QuickCreateVisual,
  SearchVisual,
  TallyVisual,
  TemplateVisual,
  ThemeVisual,
  VoiceVisual,
  WhatsAppVisual,
} from './FeatureVisuals';

// "wide" cards span two columns. Saudi Arabia: 11 cards fill 5 full rows of a 3-column grid on desktop;
// India swaps Multi-Language for GST E-Invoice, AI Business Assistant and Supplier Portal: 13 cards, 6 full rows.
const FEATURES = [
  { Visual: QuickCreateVisual, title: 'Quick Links & Quick Create', text: 'Jump straight to common actions like new sale, purchase, quotation, or payment. Create what you need in one click from the dashboard — no long menu hunting.' },
  { Visual: SearchVisual, title: 'Smart Module Search (Ctrl / Cmd + K)', text: 'Open search and find any module or action in seconds. Type a few letters and go to sales, purchase, products, reports, or Tally — without clicking through menus.', wide: 'sm:col-span-2' },
  { Visual: ThemeVisual, title: 'Custom Theme Selection', text: 'Choose the look that fits your brand. Pick from ready themes and change colours across the app so your workspace feels clean and familiar.', wide: 'lg:col-span-2' },
  { Visual: WhatsAppVisual, title: 'Send Invoice on WhatsApp', text: 'Share invoices with customers instantly on WhatsApp. Faster follow-up, fewer missed payments.' },
  { Visual: EmailVisual, title: 'Send Invoice by Email', text: 'Email invoices in a clean format from the same screen. Keep a professional trail for every customer bill.' },
  { Visual: BarcodeVisual, title: 'Barcode Scanner Support', text: 'Scan products while billing or managing stock. Less typing, fewer mistakes, and much faster counters.' },
  { Visual: VoiceVisual, title: 'Voice Assist on Billing Screens', text: 'Use voice commands while creating documents to speed up party selection and common actions — helpful for busy billing desks.' },
  { Visual: TemplateVisual, title: 'Invoice Templates & Print Layouts', text: 'Use neat invoice templates and print-ready layouts. Keep bills clear, branded, and easy for customers to read.' },
  { Visual: LanguageVisual, title: 'Multi-Language Ready', text: 'Switch the interface language when needed (including Arabic support) so teams in different regions can work comfortably.', wide: 'lg:col-span-2', only: 'SA' },
  { Visual: EInvoiceVisual, title: 'GST E-Invoice & E-Way Bill', text: 'Generate IRN and NIC e-Way bills from the sales invoice, with vehicle update, Part-B, cancel, and print in the same system.', wide: 'lg:col-span-2', only: 'IN' },
  { Visual: AssistantVisual, title: 'AI Business Assistant', text: 'Ask in plain language about this month’s sales, who owes you money, or what you owe vendors, and get the answer from your own business data.', wide: 'sm:col-span-2', only: 'IN' },
  { Visual: BranchVisual, title: 'Multi-Branch Access', text: 'Assign users across branches and work from one system. Same product, same data control, every location.' },
  { Visual: SupplierPortalVisual, title: 'Supplier Portal', text: 'Suppliers log in separately to see RFQs and purchase orders, send quotations, and submit invoices without phone calls and WhatsApp chasing.', only: 'IN' },
  { Visual: TallyVisual, title: 'Tally Integration', text: 'Export and sync with TallyPrime when your accounts team needs it. Keep billing and books connected.', wide: 'lg:col-span-2' },
];

export default function BillingFeatures({ onOpenDemoModal, country = 'IN' }) {
  const features = FEATURES.filter(({ only }) => !only || only === country);
  return (
    <section id="features" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Unique Features"
          title="Built for Real Daily Work"
          intro
          tagline="Extra tools that make Isarva faster, easier, and more personal for your team."
        />

        <Reveal className="mx-auto mb-6 max-w-3xl text-center">
          <p>
            Isarva is not only billing screens. It also gives smart shortcuts, search, themes, and sharing tools so your
            staff can work faster every day.
          </p>
        </Reveal>

        <div className="grid grid-flow-row-dense grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map(({ Visual, title, text, wide = '' }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className={wide}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white text-left card-shadow-blue">
                <LazyVisual className="h-40 sm:h-48">
                  <Visual />
                </LazyVisual>
                <div className="p-5 sm:p-6">
                  <h3 className="mb-2">{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
            <span>See All Integrations</span>
            <ArrowRight size={17} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
