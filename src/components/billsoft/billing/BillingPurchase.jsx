'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Columns3, FileClock, FileText, Package, PackageCheck, ReceiptText, ShoppingCart, Undo2, UserCheck, Wallet } from 'lucide-react';
import PurchaseScene, { PURCHASE_BEATS } from './PurchaseScene';
import { LazyVisual, Reveal, SectionHead, useBeats } from './shared';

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
  { name: 'Choose the supplier', icon: ShoppingCart, from: 0 },
  { name: 'Order and receive', icon: Package, from: 3 },
  { name: 'Returns and payments', icon: Undo2, from: 6 },
];

const STAY = 4000; // ms each step stays open on desktop

export default function BillingPurchase({ onOpenDemoModal }) {
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const [closed, setClosed] = useState([]);
  const [ref, phase, playing] = useBeats(active, PURCHASE_BEATS);
  const moving = wide && playing && !hovering;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Desktop: steps move on by themselves and wait while the mouse is over the list. Phones: scrolling leads.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => {
      const upcoming = (active + 1) % STEPS.length;
      const stage = STAGES[Math.floor(upcoming / 3)].name;
      setClosed((all) => all.filter((name) => name !== stage));
      setActive(upcoming);
    }, STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  const pick = (index) => {
    setPicked(true);
    setActive(index);
  };
  const toggleStage = (name) => setClosed((all) => (all.includes(name) ? all.filter((item) => item !== name) : [...all, name]));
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
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sticky top-20 z-10 -mx-4 bg-slate-50 px-4 pb-3 pt-2 lg:border lg:border-blue-200 lg:static lg:order-2 lg:col-span-8 xl:col-span-9 lg:mx-0 lg:flex lg:flex-col lg:overflow-hidden lg:rounded-3xl lg:bg-white lg:p-0">
            <div ref={ref} className="mx-auto max-w-md lg:mx-0 lg:max-w-none lg:overflow-hidden lg:bg-blue-50 lg:pt-4">
              <LazyVisual ratio={wide ? '804 / 298' : '516 / 298'}>
                <PurchaseScene step={active} phase={phase} wide={wide} />
              </LazyVisual>
            </div>
            <div className="hidden grow items-start gap-5 p-8 text-left lg:flex">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-billsoft text-white" aria-hidden="true">
                <ActiveIcon size={26} />
              </span>
              <div className="flex min-w-0 grow flex-col self-stretch" aria-live={picked && !moving ? 'polite' : 'off'}>
                <span className="text-sm font-semibold text-billsoft">Step {active + 1} of {STEPS.length}</span>
                <span className="mb-2 font-heading text-xl font-bold text-slate-900">{activeTitle}</span>
                <p className="min-h-14">{activeText}</p>
                <button type="button" onClick={() => pick(next)} className="mt-auto flex items-center gap-2 self-start pt-4 text-base font-bold text-billsoft hover:text-billsoft-dark">
                  {next === 0 ? 'Start again' : `Next: ${STEPS[next].title}`}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div
            onPointerEnter={(event) => event.pointerType === 'mouse' && setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            className={`card-shadow-blue text-left max-lg:!border-0 max-lg:!shadow-none lg:order-1 lg:col-span-4 xl:col-span-3 lg:rounded-3xl lg:border-l-8 lg:!border-l-billsoft lg:bg-white lg:p-4 ${closed.length ? '' : 'lg:flex lg:flex-col'}`}
          >
            {STAGES.map(({ name, icon: StageIcon, from }) => {
              const open = !wide || !closed.includes(name);
              const current = active >= from && active < from + 3;
              const label = (
                <>
                  <StageIcon size={20} className="shrink-0" aria-hidden="true" />
                  <span className="grow">{name}</span>
                </>
              );
              const bar = `flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-bold transition-colors ${current ? 'bg-blue-200 text-blue-900' : 'bg-blue-100 text-blue-800'}`;
              return (
                <div key={name} className="mt-4 lg:mt-0 lg:flex lg:grow lg:flex-col lg:pb-3 lg:last:pb-0">
                  {wide ? (
                    <button type="button" aria-expanded={open} onClick={() => toggleStage(name)} className={`${bar} hover:bg-blue-200`}>
                      {label}
                      <ChevronDown size={18} aria-hidden="true" className={`hidden shrink-0 transition-transform lg:block ${open ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <span className={bar}>{label}</span>
                  )}
                  {open && (
                    <div className="relative lg:flex lg:grow lg:flex-col lg:pt-2">
                      {/* Line that joins the step numbers */}
                      <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-0.5 -translate-x-1/2 bg-blue-200 lg:left-7 lg:ml-0.5" />
                      <ol start={from + 1} className="lg:flex lg:grow lg:flex-col">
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
                              className={`group relative flex cursor-pointer gap-4 overflow-hidden py-4 transition-colors lg:grow lg:items-center lg:gap-3 lg:rounded-xl lg:px-4 lg:py-1.5 ${isActive ? 'lg:bg-billsoft' : 'lg:hover:bg-blue-50'}`}
                            >
                              <span
                                aria-hidden="true"
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold transition-colors lg:h-7 lg:w-7 lg:text-xs ${isActive ? 'bg-billsoft text-white lg:bg-white lg:text-billsoft' : 'bg-blue-100 text-billsoft'}`}
                              >
                                {i + 1}
                              </span>
                              <div className="pt-1.5 lg:pt-0">
                                <h3 className="mb-2 lg:mb-0">
                                  <button type="button" aria-current={isActive ? 'step' : undefined} className={`text-left text-base ${isActive ? 'lg:text-white' : ''}`}>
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
                  )}
                </div>
              );
            })}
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
