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

// The nine steps in three stages; `from` is the first step of each.
const STAGES = [
  { name: 'Choose the supplier', from: 0 },
  { name: 'Order and receive', from: 3 },
  { name: 'Returns and payments', from: 6 },
];

const STAY = 9000; // ms each step stays open on desktop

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

  // Desktop: steps move on by themselves and wait while the mouse is over them; a click stops them. Phones: scrolling leads.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % STEPS.length), STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  const pick = (index) => {
    setPicked(true);
    setActive(index);
  };
  const { icon: ActiveIcon, title: activeTitle, text: activeText } = STEPS[active];
  const next = (active + 1) % STEPS.length;

  return (
    <section id="purchase" className="scroll-mt-20 overflow-x-clip bg-slate-50 section-padding-sm !py-10 lg:!py-14">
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

        {/* Desktop: step list beside the open step. Phones: the scene stays under the header while the steps scroll. */}
        <div
          className="lg:grid lg:grid-cols-12 lg:gap-8"
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
        >
          <div className="sticky top-20 z-10 -mx-4 bg-slate-50 px-4 pb-3 pt-2 lg:border lg:border-blue-200 lg:static lg:order-2 lg:col-span-8 lg:mx-0 lg:flex lg:flex-col lg:overflow-hidden lg:rounded-3xl lg:bg-white lg:p-0">
            <div ref={ref} className="mx-auto max-w-md lg:mx-0 lg:max-w-none lg:overflow-hidden lg:bg-blue-50 lg:pt-4">
              <PurchaseScene step={active} phase={phase} wide={wide} />
            </div>
            <div className="hidden grow items-start gap-5 p-8 text-left lg:flex">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-billsoft text-white" aria-hidden="true">
                <ActiveIcon size={26} />
              </span>
              <div className="flex min-w-0 grow flex-col self-stretch" aria-live={picked ? 'polite' : 'off'}>
                <span className="text-sm font-semibold text-billsoft">Step {active + 1} of {STEPS.length}</span>
                <span className="mb-2 font-heading text-2xl font-bold text-slate-900">{activeTitle}</span>
                <p className="min-h-14">{activeText}</p>
                <button type="button" onClick={() => pick(next)} className="mt-auto flex items-center gap-2 self-start pt-4 text-base font-bold text-billsoft hover:text-billsoft-dark">
                  {next === 0 ? 'Start again' : `Next: ${STEPS[next].title}`}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="text-left lg:order-1 lg:col-span-4">
            {STAGES.map(({ name, from }) => (
              <div key={name} className="mt-4 lg:mt-0 lg:pb-3 lg:last:pb-0">
                <span className="block text-sm font-bold text-emerald-700 lg:px-3 lg:pb-1">{name}</span>
                <ol start={from + 1}>
                  {STEPS.slice(from, from + 3).map(({ title, text }, offset) => {
                    const i = from + offset;
                    const isActive = i === active;
                    return (
                      <motion.li
                        key={title}
                        onViewportEnter={() => {
                          if (!wide) setActive(i);
                        }}
                        viewport={{ margin: '-62% 0px -34% 0px' }}
                        onClick={() => pick(i)}
                        className={`group relative flex cursor-pointer gap-4 overflow-hidden py-4 transition-colors lg:items-center lg:gap-3 lg:rounded-xl lg:px-3 lg:py-2 ${isActive ? 'lg:bg-billsoft' : 'lg:hover:bg-blue-100'}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold transition-colors lg:h-8 lg:w-8 lg:text-sm ${isActive ? 'bg-billsoft text-white lg:bg-white lg:text-billsoft' : 'bg-blue-100 text-billsoft'}`}
                        >
                          {i + 1}
                        </span>
                        <div className="pt-1.5 lg:pt-0">
                          <h3 className="mb-2 lg:mb-0">
                            <button type="button" aria-current={isActive ? 'step' : undefined} className={`text-left ${isActive ? 'lg:text-white' : ''}`}>
                              {title}
                            </button>
                          </h3>
                          <p className="lg:hidden">{text}</p>
                        </div>
                        {/* Time left before the next step opens by itself */}
                        {isActive && moving && (
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: STAY / 1000, ease: 'linear' }}
                            className="absolute inset-x-0 bottom-0 hidden h-1 origin-left bg-blue-300 lg:block"
                          />
                        )}
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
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
