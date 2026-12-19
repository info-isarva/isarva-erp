'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, FileCheck2, FileClock, FileText, Printer, ScanBarcode, ShoppingCart, TrendingUp, Undo2, Wallet } from 'lucide-react';
import { Reveal, SectionHead, useLoop } from './shared';

const STEPS = [
  {
    icon: FileCheck2,
    title: 'Sales Invoice',
    text: 'Create GST-ready invoices with barcode scan, quick customer select, discounts, and taxes like GST, IGST, Cess, Cess Non-Advol, TCS, and TDS. Use neat templates, print anytime, and send the bill by Email or WhatsApp.',
    image: '/images/gst-tax-invoice.jpg',
    alt: 'GST tax invoice with a QR code',
  },
  {
    icon: ShoppingCart,
    title: 'Sales Order',
    text: 'Take confirmed customer orders before delivery or billing. Track what is ordered, keep tax and discount details intact, and convert the order into a sales invoice when you are ready.',
    image: '/images/erp-features/erp-sales-marketing.jpg',
    alt: 'Two business people shaking hands on a confirmed order',
  },
  {
    icon: FileText,
    title: 'Quotation',
    text: 'Share professional price quotes with customers in a few clicks. Once approved, convert the quotation into a sales invoice without re-entering the same details.',
    image: '/images/crm/concepts/quotations-3d.jpg',
    alt: 'Illustration of an approved price quotation',
  },
  {
    icon: FileClock,
    title: 'Proforma Invoice',
    text: 'Send a proforma when the customer needs a formal estimate before final billing. Convert it into a sales invoice later and keep the full trail clean.',
    image: '/images/pricing-plan-billsoft.webp',
    alt: 'Illustration of an invoice document with a tick',
    contain: true,
  },
  {
    icon: Undo2,
    title: 'Sales Return',
    text: 'Handle returns without mess. Record returned items against the original sale, update stock, and adjust the customer balance in a clear way.',
    image: '/home-draft/ind-retail.webp',
    alt: 'Illustration of a retail store counter',
  },
  {
    icon: Wallet,
    title: 'Payment In',
    text: 'Record money received as advance or against a selected invoice. Keep paid, partly paid, and due amounts visible so collection stays under control.',
    image: '/images/pricing-hero-3d.webp',
    alt: 'Illustration of a payment terminal, coins and reports',
    contain: true,
  },
];

const SOURCES = [
  { icon: FileText, title: 'Quotation', path: 'M0 28 C 130 28, 110 96, 240 96' },
  { icon: FileClock, title: 'Proforma', path: 'M0 96 L 240 96' },
  { icon: ShoppingCart, title: 'Sales Order', path: 'M0 164 C 130 164, 110 96, 240 96' },
];

const EXTRAS = [
  { icon: Printer, text: 'Print invoices and related documents' },
  { icon: TrendingUp, text: 'Sales trend graphs to track growth' },
  { icon: ScanBarcode, text: 'Barcode, tax, discount, and share options where the document needs them' },
];

function StepImage({ step, sizes }) {
  return (
    <Image
      src={step.image}
      alt={step.alt}
      fill
      sizes={sizes}
      className={step.contain ? 'object-contain p-8 sm:p-12' : 'object-cover'}
    />
  );
}

// Position of a card in the fanned stack: 0 = front, 1-2 = waiting behind, negative = already dealt.
function stackPose(offset) {
  if (offset < 0) return { x: '-18%', y: '-115%', rotate: -14, scale: 1, opacity: 0 };
  const depth = Math.min(offset, 3);
  return { x: `${depth * 5}%`, y: `${depth * -9}%`, rotate: depth * 4, scale: 1 - depth * 0.06, opacity: offset > 2 ? 0 : 1 };
}

function StepStack({ active }) {
  return (
    <div
      className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-billsoft-dark to-indigo-950"
      style={{ aspectRatio: 1.12 }}
    >
      <div className="relative mt-8 w-4/5" style={{ aspectRatio: 4 / 3 }}>
        {STEPS.map((step, i) => (
          <motion.div
            key={step.title}
            initial={false}
            animate={stackPose(i - active)}
            transition={{ type: 'spring', stiffness: 110, damping: 19 }}
            className="absolute inset-0 rounded-3xl bg-white p-2.5"
            style={{ zIndex: STEPS.length - i, boxShadow: '0 30px 60px -20px rgba(2, 6, 60, 0.6)' }}
            aria-hidden={i !== active}
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-blue-50">
              <StepImage step={step} sizes="40vw" />
              <motion.div
                initial={false}
                animate={{ opacity: i > active ? 0.35 : 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-billsoft-dark"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ConvertFlow() {
  const [ref, looping] = useLoop();

  return (
    <div ref={ref} className="grid grid-cols-1 items-center gap-4 rounded-3xl bg-gradient-to-br from-blue-500 via-billsoft-dark to-indigo-950 p-5 sm:grid-cols-3 sm:gap-0 sm:p-8">
      <ul className="space-y-3">
        {SOURCES.map(({ icon: Icon, title }, i) => (
          <Reveal key={title} as="li" delay={i * 0.1} y={14}>
            <span className="flex h-14 items-center gap-3 rounded-xl border border-white/25 bg-white/15 px-4 text-base font-semibold text-white">
              <Icon size={19} className="shrink-0" />
              {title}
            </span>
          </Reveal>
        ))}
      </ul>

      <svg viewBox="0 0 240 192" preserveAspectRatio="none" className="hidden h-48 w-full sm:block" aria-hidden="true">
        {SOURCES.map(({ title, path }, i) => (
          <g key={title} fill="none">
            <motion.path
              d={path}
              className="stroke-white/40"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.15 }}
            />
            {looping && (
              <motion.path
                d={path}
                className="stroke-white"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0.12, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.88], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.8, delay: 1.2 + i * 0.6, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}
              />
            )}
          </g>
        ))}
      </svg>

      <ArrowRight size={22} className="mx-auto rotate-90 text-white sm:hidden" aria-hidden="true" />

      <Reveal delay={0.4} y={14}>
        <motion.span
          animate={looping ? { scale: [1, 1.03, 1] } : undefined}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center gap-3 rounded-2xl bg-white px-4 py-7 font-heading text-lg font-bold text-billsoft"
        >
          <FileCheck2 size={24} className="shrink-0" />
          Sales Invoice
        </motion.span>
      </Reveal>
    </div>
  );
}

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
            Isarva covers the full sales journey in simple screens. Create documents quickly, convert when the deal is
            ready, print clean invoices, and share them with customers on Email or WhatsApp.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Desktop: image stays in place while the steps scroll past it */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <StepStack active={active} />
            </div>
          </div>

          <ol className="relative space-y-5 text-left lg:space-y-0">
            {STEPS.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === active;
              const isReached = i <= active;
              return (
                <motion.li
                  key={item.title}
                  onViewportEnter={() => setActive(i)}
                  viewport={{ margin: '-45% 0px -45% 0px' }}
                  className="relative overflow-hidden rounded-3xl border border-blue-100 bg-blue-50 lg:flex lg:items-center lg:py-1.5 lg:gap-6 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent"
                >
                  <div className="relative bg-white lg:hidden" style={{ aspectRatio: 16 / 10 }}>
                    <StepImage step={item} sizes="92vw" />
                  </div>

                  {/* Desktop rail: fills down to the active step */}
                  <div className="hidden w-14 shrink-0 self-stretch lg:-my-1.5 lg:block" aria-hidden="true">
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
                        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ring-8 ring-white transition-colors duration-300 ${
                          isReached ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'
                        }`}
                      >
                        <Icon size={24} />
                      </motion.span>
                    </div>
                  </div>

                  <div className={`relative p-5 transition-opacity duration-500 sm:p-7 lg:grow ${isActive ? '' : 'lg:opacity-60'}`}>
                    {isActive && (
                      <motion.span
                        layoutId="billingSalesActive"
                        transition={{ type: 'spring', stiffness: 170, damping: 26 }}
                        className="absolute inset-0 hidden rounded-3xl border border-blue-200 bg-blue-50 lg:block"
                      />
                    )}
                    <div className="relative">
                      <div className="mb-3 flex items-center gap-3 lg:mb-2.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-billsoft text-white lg:hidden" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <h3>{item.title}</h3>
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 rounded-3xl bg-blue-50 p-5 text-left sm:p-8">
          <h3 className="mb-5">Across the sales flow</h3>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-center lg:gap-8">
            <div className="lg:col-span-3">
              <ConvertFlow />
            </div>
            <ul className="space-y-3 lg:col-span-2">
              {EXTRAS.map(({ icon: Icon, text }, i) => (
                <Reveal key={text} as="li" delay={i * 0.1} y={14} className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-4 text-base font-medium text-slate-800">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-billsoft">
                    <Icon size={20} />
                  </span>
                  <span>{text}</span>
                </Reveal>
              ))}
            </ul>
          </div>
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
