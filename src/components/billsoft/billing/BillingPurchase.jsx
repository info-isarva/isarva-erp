'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Columns3, FileClock, FileText, PackageCheck, ReceiptText, ShoppingCart, Undo2, UserCheck, Wallet } from 'lucide-react';
import { Reveal, SectionHead, useLoop } from './shared';

const CARDS = [
  {
    icon: UserCheck,
    title: 'Suppliers',
    text: 'Add suppliers and approve them before use. Only approved vendors can be used in purchase documents, so buying stays safe and organised.',
    image: '/images/hrms/concepts/onboarding-3d.jpg',
    alt: 'Illustration of profiles being reviewed and approved',
  },
  {
    icon: Columns3,
    title: 'RFQ & Vendor Portal',
    text: 'Raise an RFQ and invite vendors to bid. Vendors log in, submit their price, and you compare offers side by side — then select the best one and convert it into a Purchase Order.',
    image: '/images/erp-features/erp-accounting-finance.jpg',
    alt: 'Two people comparing offers at a desk',
  },
  {
    icon: FileText,
    title: 'Purchase Quotation',
    text: 'Collect and store purchase quotes from vendors in one place. Use them to decide pricing and move ahead to order when ready.',
    image: '/images/crm/mockups/quotations_v2.png',
    alt: 'List of quotations on screen',
  },
  {
    icon: FileClock,
    title: 'Purchase Proforma',
    text: 'Receive or record a purchase proforma before final purchase billing. Keep the estimate ready and convert or link it into the next purchase step.',
    image: '/images/erp-features/erp-team-cta.jpg',
    alt: 'Two colleagues reviewing an estimate on a laptop',
  },
  {
    icon: ShoppingCart,
    title: 'Purchase Order (PO)',
    text: 'Create clear purchase orders for approved suppliers, including PO schedule when delivery is planned in parts. Track what you ordered and what is still pending.',
    image: '/images/billsoft-card-preview.jpg',
    alt: 'Billing software open on an office monitor',
  },
  {
    icon: PackageCheck,
    title: 'Purchase Receipt',
    text: 'Record goods received against your purchase with clean invoice templates. Match receipts to orders so stock and bills stay accurate.',
    image: '/home-draft/ind-distribution.webp',
    alt: 'Illustration of goods arriving at a warehouse',
  },
  {
    icon: Undo2,
    title: 'Purchase Return',
    text: 'Return goods to the supplier with a proper record. Update stock and adjust payable amounts without manual juggling.',
    image: '/images/pos/smart-inventory-counter.jpg',
    alt: 'Stock records on a counter screen beside a receipt printer',
  },
  {
    icon: ReceiptText,
    title: 'Expense',
    text: 'Log business expenses in a simple way so day-to-day costs are not missed in reports.',
    image: '/images/erp-features/erp-dashboard-hero.jpg',
    alt: 'Business dashboard with cost and sales charts',
  },
  {
    icon: Wallet,
    title: 'Payment Out',
    text: 'Pay advances or settle a selected purchase bill. Track what is paid to suppliers and what is still due.',
    image: '/home-draft/gst-shield.webp',
    alt: 'Illustration of a protected payment with coins and a bill',
  },
];

// Card picture leans back like a screen, then stands up on hover.
const SCREEN_TILT = { rest: { rotateX: 16, y: 0 }, hover: { rotateX: 0, y: -4 } };

export default function BillingPurchase({ onOpenDemoModal }) {
  const [ref, looping] = useLoop();

  return (
    <section id="purchase" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Purchase Module"
          title="Buy Smart. Control Costs."
          intro
          tagline="Manage suppliers, quotes, orders, receipts, and payments without confusion."
        />

        <Reveal className="mx-auto mb-6 max-w-3xl text-center">
          <p>
            Isarva helps you buy with control — from supplier approval and RFQ bidding to PO, receipt, returns, and
            payment out. Compare vendor prices, pick the best offer, and keep every purchase linked.
          </p>
        </Reveal>

        <ol ref={ref} className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, text, image, alt }, i) => {
            const column = i % 3;
            const delay = column * 0.18;
            const lineEnd = `${i % 2 === 0 ? 'sm:-right-6' : 'sm:right-0'} ${column === 2 ? 'lg:right-0' : 'lg:-right-6'}`;
            return (
              <li key={title} className="flex flex-col">
                {/* Connecting line: draws card by card, then light runs along each row */}
                <div className="relative mb-3 hidden h-3 sm:block" aria-hidden="true">
                  <div className={`absolute inset-y-0 left-0 flex items-center overflow-hidden ${lineEnd}`}>
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                      transition={{ duration: 0.6, delay: delay + 0.15, ease: 'easeInOut' }}
                      className="h-0.5 w-full origin-left bg-blue-200"
                    />
                    {looping && (
                      <motion.span
                        initial={{ left: '-30%' }}
                        animate={{ left: '100%' }}
                        transition={{ duration: 1.1, delay: 1 + column * 0.95, repeat: Infinity, repeatDelay: 2.6, ease: 'linear' }}
                        className="absolute h-1 w-1/4 rounded-full bg-gradient-to-r from-transparent to-billsoft"
                      />
                    )}
                  </div>
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay }}
                    className="absolute left-0 h-3 w-3 rounded-full bg-billsoft ring-4 ring-blue-100"
                  />
                </div>

                <Reveal delay={delay} className="flex-1">
                  <motion.article initial="rest" animate="rest" whileHover="hover" className="group h-full overflow-hidden rounded-3xl border bg-white text-left card-shadow-blue">
                    {/* Every picture sits as a tilted screen on the same stage, in the same blue tone */}
                    <div
                      className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 via-blue-50 to-indigo-200 sm:h-56"
                      style={{ perspective: 900 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-billsoft-dark to-indigo-950 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <motion.div
                        variants={SCREEN_TILT}
                        transition={{ type: 'spring', stiffness: 170, damping: 20 }}
                        className="absolute inset-x-7 -bottom-4 top-7 rounded-2xl bg-white p-1.5"
                        style={{ originY: 1, boxShadow: '0 18px 40px -12px rgba(30, 58, 138, 0.45)' }}
                      >
                        <div className="relative isolate h-full w-full overflow-hidden rounded-xl bg-blue-50">
                          <Image
                            src={image}
                            alt={alt}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-billsoft opacity-75 mix-blend-color transition-opacity duration-500 group-hover:opacity-0" />
                        </div>
                      </motion.div>
                    </div>
                    <div className="relative px-5 pb-6 sm:px-6">
                      <span className="relative -mt-7 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-billsoft text-white ring-4 ring-white">
                        <Icon size={24} />
                      </span>
                      <h3 className="mb-2">{title}</h3>
                      <p>{text}</p>
                    </div>
                  </motion.article>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex justify-center">
          <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
            <span>Streamline Your Purchases</span>
            <ArrowRight size={17} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
