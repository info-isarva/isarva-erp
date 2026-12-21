'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Columns3, FileClock, FileText, PackageCheck, ReceiptText, ShoppingCart, Undo2, UserCheck, Wallet } from 'lucide-react';
import PurchaseScene, { PURCHASE_BEATS } from './PurchaseScene';
import { Reveal, SectionHead, useBeats } from './shared';

const STEPS = [
  {
    icon: UserCheck,
    title: 'Suppliers',
    text: 'Add suppliers and approve them before use. Only approved vendors can be used in purchase documents, so buying stays safe and organised.',
  },
  {
    icon: Columns3,
    title: 'RFQ & Vendor Portal',
    text: 'Raise an RFQ and invite vendors to bid. Vendors log in, submit their price, and you compare offers side by side — then select the best one and convert it into a Purchase Order.',
  },
  {
    icon: FileText,
    title: 'Purchase Quotation',
    text: 'Collect and store purchase quotes from vendors in one place. Use them to decide pricing and move ahead to order when ready.',
  },
  {
    icon: FileClock,
    title: 'Purchase Proforma',
    text: 'Receive or record a purchase proforma before final purchase billing. Keep the estimate ready and convert or link it into the next purchase step.',
  },
  {
    icon: ShoppingCart,
    title: 'Purchase Order (PO)',
    text: 'Create clear purchase orders for approved suppliers, including PO schedule when delivery is planned in parts. Track what you ordered and what is still pending.',
  },
  {
    icon: PackageCheck,
    title: 'Purchase Receipt',
    text: 'Record goods received against your purchase with clean invoice templates. Match receipts to orders so stock and bills stay accurate.',
  },
  {
    icon: Undo2,
    title: 'Purchase Return',
    text: 'Return goods to the supplier with a proper record. Update stock and adjust payable amounts without manual juggling.',
  },
  {
    icon: ReceiptText,
    title: 'Expense',
    text: 'Log business expenses in a simple way so day-to-day costs are not missed in reports.',
  },
  {
    icon: Wallet,
    title: 'Payment Out',
    text: 'Pay advances or settle a selected purchase bill. Track what is paid to suppliers and what is still due.',
  },
];

const STAY = 5200; // ms each step stays open on desktop

export default function BillingPurchase({ onOpenDemoModal }) {
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const [ref, phase, playing] = useBeats(active, PURCHASE_BEATS);
  const moving = wide && playing && !hovering && !picked;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Desktop: steps move on by themselves until one is pointed at or clicked. Phones: scrolling leads.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % STEPS.length), STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  return (
    <section id="purchase" className="scroll-mt-20 overflow-x-clip border-y border-slate-200 bg-slate-50 section-padding-sm !py-10 lg:!py-14">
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

        {/* The scene stays under the header while the steps scroll, so every step can be seen playing */}
        <div>
          <div ref={ref} className="sticky top-20 z-10 -mx-4 bg-slate-50 px-4 pb-3 pt-2 lg:mx-0 lg:px-0 lg:pb-5">
            <div className="mx-auto max-w-md lg:max-w-4xl">
              <PurchaseScene step={active} phase={phase} wide={wide} />
            </div>
          </div>

          <ol className="grid grid-cols-1 text-left lg:grid-cols-3 lg:gap-y-2" onPointerLeave={() => setHovering(false)}>
            {STEPS.map(({ icon: Icon, title, text }, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <motion.li
                  key={title}
                  onViewportEnter={() => {
                    if (!wide) setActive(i);
                  }}
                  viewport={{ margin: '-62% 0px -34% 0px' }}
                  onPointerEnter={(event) => {
                    if (!wide || event.pointerType !== 'mouse') return;
                    setHovering(true);
                    setActive(i);
                  }}
                  onClick={() => {
                    setPicked(true);
                    setActive(i);
                  }}
                  className="group relative flex cursor-pointer gap-4 py-4 lg:block lg:py-3"
                >
                  <div className="relative flex shrink-0 items-start lg:mb-4 lg:items-center" aria-hidden="true">
                    <span
                      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        isActive || isDone ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'
                      }`}
                    >
                      <Icon size={22} />
                    </span>
                    {/* Route to the next step: down on phones, across on desktop */}
                    {i < STEPS.length - 1 && (
                      <span className="absolute inset-x-0 -bottom-8 top-12 mx-auto w-0.5 bg-blue-200 lg:static lg:mx-0 lg:h-0.5 lg:w-auto lg:grow">
                        <motion.span
                          key={`${isActive}-${moving}`}
                          initial={{ scaleX: isDone || !wide ? 1 : 0 }}
                          animate={{ scaleX: isDone || isActive || !wide ? 1 : 0 }}
                          transition={{ duration: isActive && moving ? STAY / 1000 : 0.3, ease: 'linear' }}
                          className={`block h-full w-full origin-left bg-billsoft ${isDone || (wide && isActive) ? '' : 'opacity-0'}`}
                        />
                      </span>
                    )}
                  </div>
                  <div className="pt-2.5 lg:pr-8 lg:pt-0">
                    <h3 className={`mb-2 ${isActive ? 'lg:!text-billsoft' : ''}`}>
                      <button
                        type="button"
                        aria-current={isActive ? 'step' : undefined}
                        className="text-left transition-colors group-hover:text-billsoft"
                      >
                        {title}
                      </button>
                    </h3>
                    <p>{text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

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
