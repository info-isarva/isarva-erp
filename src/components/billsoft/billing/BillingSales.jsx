'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileCheck2, FileClock, FileText, Printer, ScanBarcode, ShoppingCart, TrendingUp, Truck, Undo2, Wallet } from 'lucide-react';
import SaleScene from './SaleScene';
import { LazyVisual, Reveal, SectionHead } from './shared';

const STEPS = [
  {
    icon: FileText,
    title: 'Quotation',
    text: 'Share professional price quotes with customers in a few clicks. Once approved, convert the quotation into a sales invoice without re-entering the same details.',
  },
  {
    icon: FileClock,
    title: 'Proforma Invoice',
    text: 'Send a proforma when the customer needs a formal estimate before final billing. Convert it into a sales invoice later and keep the full trail clean.',
  },
  {
    icon: ShoppingCart,
    title: 'Sales Order',
    text: 'Take confirmed customer orders before delivery or billing. Track what is ordered, keep tax and discount details intact, and convert the order into a sales invoice when you are ready.',
  },
  {
    icon: Truck,
    title: 'Delivery Challan',
    text: 'Send goods before billing, from a sales order or on its own, for full or partial dispatch. Stock updates on issue, and you can convert the challan into a sales invoice later.',
  },
  {
    icon: FileCheck2,
    title: 'Sales Invoice',
    text: 'Create GST-ready invoices with barcode scan, quick customer select, discounts, and taxes like GST, IGST, Cess, Cess Non-Advol, TCS, and TDS. Use neat templates, print anytime, and send the bill by Email or WhatsApp.',
  },
  {
    icon: Undo2,
    title: 'Sales Return',
    text: 'Handle returns without mess. Record returned items against the original sale, update stock, and adjust the customer balance in a clear way.',
  },
  {
    icon: Wallet,
    title: 'Payment In',
    text: 'Record money received as advance or against a selected invoice. Keep paid, partly paid, and due amounts visible so collection stays under control.',
  },
];

const EXTRAS = [
  { icon: Printer, text: 'Print invoices and related documents' },
  { icon: TrendingUp, text: 'Sales trend graphs to track growth' },
  { icon: ScanBarcode, text: 'Barcode, tax, discount, and share options where the document needs them' },
];

export default function BillingSales({ onOpenDemoModal }) {
  const [active, setActive] = useState(0);

  return (
    <section id="sales" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Sales Module"
          title="Sell Faster. Collect Better."
          intro
          tagline="From quote to payment — every sales step stays connected in one flow."
        />

        <Reveal className="mx-auto mb-6 max-w-3xl text-center lg:mb-8">
          <p>
            Isarva covers the full sales journey in simple screens. Create documents quickly, dispatch goods when the order is ready, convert to an invoice for billing, print clean documents, and share them with customers on Email or WhatsApp.
          </p>
        </Reveal>

        <div className="lg:grid lg:grid-cols-2 lg:gap-10">
          {/* The scene stays in view while the steps scroll: beside it on desktop, under it on phones */}
          <div className="sticky top-20 z-10 -mx-4 bg-white px-4 pb-3 pt-2 lg:static lg:mx-0 lg:p-0">
            <div className="mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-xl">
              <LazyVisual ratio="480 / 400">
                <SaleScene step={active} />
              </LazyVisual>
            </div>
          </div>

          <ol className="relative text-left">
            {STEPS.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === active;
              const isReached = i <= active;
              return (
                <motion.li
                  key={item.title}
                  onViewportEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  viewport={{ margin: '-58% 0px -38% 0px' }}
                  className="group relative flex cursor-pointer items-center gap-3 py-1.5 sm:gap-6"
                >
                  {/* Rail: fills down to the active step */}
                  <div className="-my-1.5 w-11 shrink-0 self-stretch sm:w-14" aria-hidden="true">
                    <div className="relative flex h-full items-center justify-center">
                      <span className={`absolute inset-x-0 mx-auto w-0.5 bg-blue-100 ${i === 0 ? 'bottom-0 top-1/2' : i === STEPS.length - 1 ? 'bottom-1/2 top-0' : 'inset-y-0'}`} />
                      {i > 0 && (
                        <motion.span
                          initial={false}
                          animate={{ scaleY: isReached ? 1 : 0 }}
                          transition={{ duration: 0.45 }}
                          className="absolute inset-x-0 bottom-1/2 top-0 mx-auto w-0.5 origin-top bg-billsoft"
                        />
                      )}
                      {i < STEPS.length - 1 && (
                        <motion.span
                          initial={false}
                          animate={{ scaleY: i < active ? 1 : 0 }}
                          transition={{ duration: 0.45 }}
                          className="absolute inset-x-0 bottom-0 top-1/2 mx-auto w-0.5 origin-top bg-billsoft"
                        />
                      )}
                      <motion.span
                        initial={false}
                        animate={{ scale: isActive ? 1 : 0.8 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className={`relative flex h-11 w-11 items-center justify-center rounded-2xl ring-8 ring-white transition-colors duration-300 sm:h-14 sm:w-14 ${
                          isReached ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'
                        }`}
                      >
                        <Icon size={22} />
                      </motion.span>
                    </div>
                  </div>

                  <div className="relative min-w-0 grow p-4 sm:p-6">
                    {isActive && (
                      <motion.span
                        layoutId="billingSalesActive"
                        transition={{ type: 'spring', stiffness: 170, damping: 26 }}
                        className="card-shadow-blue absolute inset-0 rounded-3xl border border-blue-200/80 bg-blue-50"
                      />
                    )}
                    <div className="relative">
                      <h3 className="mb-2">
                        {/* The click is handled by the whole step; the button makes it reachable by keyboard */}
                        <button type="button" aria-current={isActive ? 'step' : undefined} className="text-left transition-colors group-hover:text-billsoft">
                          {item.title}
                        </button>
                      </h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 border-y border-blue-100 py-6 text-left lg:flex lg:items-center lg:gap-10">
          <h3 className="mb-4 shrink-0 lg:mb-0">Across the sales flow</h3>
          <ul className="grid grow grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
            {EXTRAS.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} as="li" delay={i * 0.1} y={14} className="flex items-start gap-3 text-base font-medium text-slate-800">
                <Icon size={22} className="mt-0.5 shrink-0 text-billsoft" aria-hidden="true" />
                <span>{text}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex justify-center">
          <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
            <span>Start Selling Smarter</span>
            <ArrowRight size={17} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
