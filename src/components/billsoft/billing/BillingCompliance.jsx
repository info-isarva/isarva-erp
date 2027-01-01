'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgePercent,
  CalendarClock,
  Car,
  Check,
  ChevronDown,
  CircleCheck,
  CircleX,
  ClipboardList,
  Cloud,
  CloudUpload,
  Database,
  ExternalLink,
  FileCheck2,
  FileOutput,
  FileSearch,
  IndianRupee,
  Lock,
  MonitorCheck,
  Package,
  Receipt,
  RefreshCw,
  Search,
  ShieldCheck,
  Target,
  Timer,
  Truck,
} from 'lucide-react';
import { Reveal, SectionHead, useLoop } from './shared';

const EASE = [0.22, 1, 0.36, 1];
const PROMISES = ['Generate', 'Validate', 'Track', 'Manage', 'Stay Compliant'];

// Small "IRN" mark used in place of an icon.
function IrnMark() {
  return <span className="text-xs font-bold">IRN</span>;
}

// Keeps "E-Way" and "E-Invoice" from breaking at the hyphen.
function keepTogether(text) {
  return text.split(/(E-(?:Way|Invoice)s?)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

// Full class strings so Tailwind keeps them.
const MODULES = [
  {
    id: 'eway',
    title: 'E-Way Bill Module',
    text: 'Generate, manage and track E-Way Bills for your transportation needs.',
    icon: Truck,
    header: 'bg-gradient-to-r from-sky-600 to-blue-700',
    frame: 'border-blue-200 bg-blue-50/50',
    shadow: 'card-shadow-blue',
    tile: 'bg-blue-100 text-blue-700',
    tileOn: 'bg-blue-600 text-white',
    number: 'text-blue-700',
    active: 'outline-blue-500',
    tab: 'text-blue-700',
    steps: [
      { title: 'Convert Invoice to E-Way Bill', icon: FileOutput, text: 'Turn an existing sales invoice into an E-Way Bill without re-entering data.' },
      { title: 'Generate E-Way Bill', icon: CloudUpload, text: 'Validate invoice and transportation data with the official E-Way Bill system to get an E-Way Bill number.' },
      { title: 'View Details & Status', icon: Search, text: 'Get full details – parties, goods value, transport info, validity and live status.' },
      { title: 'Update Vehicle Details', icon: Car, text: 'Change vehicle numbers or transport info for active E-Way Bills while keeping reference data intact.' },
      { title: 'Cancel E-Way Bill', icon: CircleX, text: 'Submit cancellation requests when transactions or transportation become invalid.' },
      { title: 'Extend Validity', icon: CalendarClock, text: 'Increase validity when additional transport time is required, as per regulatory rules.' },
      { title: 'Secure Authentication', icon: Lock, text: 'Connect to the E-Way Bill portal using maintained credentials (username, password, settings).' },
      { title: 'Full Lifecycle Management', icon: ClipboardList, text: 'Manage the complete E-Way Bill lifecycle from one platform.' },
    ],
  },
  {
    id: 'einvoice',
    title: 'E-Invoice Module',
    text: 'Handle electronic invoice compliance, IRN generation, retrieval and cancellation.',
    icon: FileCheck2,
    header: 'bg-gradient-to-r from-violet-700 to-purple-600',
    frame: 'border-violet-200 bg-violet-50/50',
    shadow: 'card-shadow-purple',
    tile: 'bg-violet-100 text-violet-700',
    tileOn: 'bg-violet-600 text-white',
    number: 'text-violet-700',
    active: 'outline-violet-500',
    tab: 'text-violet-700',
    steps: [
      { title: 'Generate E-Invoice', icon: FileCheck2, text: 'Prepare and submit invoice, supplier, customer, tax and item details for validation.' },
      { title: 'Generate IRN', icon: IrnMark, text: 'Get and store the Invoice Reference Number (IRN), along with acknowledgement details.' },
      { title: 'Get IRN / E-Invoice Details', icon: Search, text: 'Fetch IRN details, acknowledgement number/date, tax info and current invoice status.' },
      { title: 'Cancel IRN / E-Invoice', icon: CircleX, text: 'Submit cancellation requests within permitted regulatory windows.' },
      { title: 'Secure Authentication', icon: ShieldCheck, text: 'Authenticate the application using API credentials and authorization settings.' },
      { title: 'Validate Invoice Data', icon: CircleCheck, text: 'Pre-validate GST details, taxable values, GST rates and transaction types before submission.' },
      { title: 'Response & Document Storage', icon: Database, text: 'Save response data and IRN details for tracking and audit purposes.' },
      { title: 'Complete E-Invoice Lifecycle', icon: RefreshCw, text: 'End-to-end workflow from authentication through IRN generation, verification and cancellation.' },
    ],
  },
];

const INVOICE_DATA = [
  { title: 'Invoice Details', text: 'Number, Date, Value', icon: Receipt },
  { title: 'GST Information', text: 'Supplier & Recipient', icon: BadgePercent },
  { title: 'Item Details', text: 'Products / Services', icon: Package },
  { title: 'Transport Details', text: 'Vehicle / Movement', icon: Truck },
];

const BENEFITS = [
  { title: 'Saves Time', text: 'No re-entry of data, less manual work.', icon: Timer },
  { title: 'Reduces Errors', text: 'Data is validated before submission.', icon: Target },
  { title: 'Ensures Compliance', text: 'Meets GST and regulatory requirements.', icon: ShieldCheck },
  { title: 'Real-Time Tracking', text: 'Stay updated with live status and responses.', icon: MonitorCheck },
  { title: 'Centralized Management', text: 'Everything from one platform.', icon: Cloud },
  { title: 'Better Visibility', text: 'Easy access to records for audit and reporting.', icon: FileSearch },
];

// One clock runs the whole story:
// 0–3 the invoice data is read, 4 it is sent to both modules, 5–12 both modules run steps 1–8, 13–14 rest.
const SEND = INVOICE_DATA.length;
const FIRST_STEP = SEND + 1;
const LAST_TICK = FIRST_STEP + MODULES[0].steps.length + 1;
const TICK_MS = 1100;

// A dot running along a connector line. `to` is the side it travels to.
function Runner({ to, className }) {
  const axis = to === 'bottom' ? 'top' : 'left';
  const path = to === 'left' ? ['100%', '0%'] : ['0%', '100%'];
  return (
    <motion.span
      className={`absolute h-2.5 w-2.5 rounded-full ${axis === 'top' ? 'left-1/2 -ml-1.5' : 'top-1/2 -ml-1 -mt-1.5'} ${className}`}
      initial={{ [axis]: path[0], opacity: 0 }}
      animate={{ [axis]: path, opacity: [0, 1, 1, 0] }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    />
  );
}

function StemDown({ running, className = 'h-6', line = 'bg-blue-300', dot = 'bg-blue-600', arrow = 'text-blue-500' }) {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <span className={`relative w-0.5 ${line} ${className}`}>{running && <Runner to="bottom" className={dot} />}</span>
      <ChevronDown size={16} strokeWidth={2.6} className={`-mt-2 ${arrow}`} />
    </div>
  );
}

// The sales invoice both modules read from.
function InvoiceHub({ tick }) {
  const sent = tick === null || tick >= SEND;
  return (
    <article className="card-shadow-blue flex h-full flex-col rounded-3xl border border-blue-200 bg-gradient-to-b from-blue-100 to-blue-50 p-4 text-center sm:p-5">
      <div className="grid flex-1 items-center gap-4 md:grid-cols-2 xl:flex xl:flex-col xl:gap-3">
        <div>
          <span className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-white ring-1 ring-blue-200" aria-hidden="true">
            <Image src="/favicon.png" alt="" aria-hidden="true" width={60} height={60} unoptimized />
            <motion.span
              className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white ring-4 ring-blue-100"
              animate={tick === SEND ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <IndianRupee size={16} strokeWidth={2.6} />
            </motion.span>
          </span>
          <h3>Sales Invoice</h3>
          <span className="mt-2 block text-sm leading-relaxed text-slate-600">
            Start with your existing sales invoice. We use the same data (document number, date, GST details, parties,
            items, etc.) for both {keepTogether('E-Way Bill and E-Invoice')} processes.
          </span>
        </div>

        <div className="hidden w-full flex-1 flex-col items-center xl:flex" aria-hidden="true">
          <span className="relative min-h-4 w-0.5 flex-1 bg-blue-300">{tick === 0 && <Runner to="bottom" className="bg-blue-600" />}</span>
          <ChevronDown size={16} strokeWidth={2.6} className="-mt-2 text-blue-500" />
        </div>

        <ul className="w-full divide-y divide-slate-100 rounded-2xl border border-blue-200 bg-white px-3 text-left">
          {INVOICE_DATA.map(({ title, text, icon: Icon }, i) => {
            const read = tick === null || tick >= i;
            return (
              <li key={title} className="flex items-center gap-3 py-2.5">
                <span
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
                    read ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'
                  }`}
                  aria-hidden="true"
                >
                  <Icon size={17} strokeWidth={2.2} />
                  <motion.span
                    initial={false}
                    animate={{ scale: read ? 1 : 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white ring-2 ring-white"
                  >
                    <Check size={10} strokeWidth={4} />
                  </motion.span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">{title}</span>
                  <span className="block text-xs text-slate-600">{text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-2">
        <StemDown running={tick === SEND - 1} />
      </div>
      <motion.span
        animate={tick === SEND ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={{ duration: 0.6 }}
        className={`flex flex-wrap items-center justify-center gap-x-2 rounded-2xl px-4 py-2.5 text-sm font-bold text-white transition-colors duration-500 ${
          sent ? 'bg-blue-700' : 'bg-blue-600'
        }`}
      >
        One Invoice
        <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
        Two Compliances
      </motion.span>
    </article>
  );
}

function StepCard({ step, number, module, active }) {
  const Icon = step.icon;
  return (
    <li className="flex">
      <article
        className={`${module.shadow} flex-1 rounded-2xl border border-slate-200 bg-white p-3.5 text-left outline outline-2 ${active ? module.active : 'outline-transparent'}`}
      >
        <div className="flex items-center gap-3">
          <motion.span
            animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }}
            transition={{ duration: 0.5 }}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${active ? module.tileOn : module.tile}`}
            aria-hidden="true"
          >
            <Icon size={20} strokeWidth={2.1} />
          </motion.span>
          <h4 className="min-w-0">
            <span className={module.number}>{number}.</span> {keepTogether(step.title)}
          </h4>
        </div>
        <span className="mt-2 block text-sm leading-snug text-slate-600">{keepTogether(step.text)}</span>
      </article>
    </li>
  );
}

function Module({ module, step, running, shown }) {
  const Icon = module.icon;
  return (
    <div
      id={`compliance-${module.id}`}
      className={`h-full flex-col overflow-hidden rounded-3xl border ${module.frame} ${shown ? 'flex' : 'hidden md:flex'}`}
    >
      {/* --text-main is the global heading colour */}
      <div className={`flex items-center gap-4 p-4 text-left text-white sm:p-5 ${module.header}`} style={{ '--text-main': '#ffffff' }}>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/15 ring-2 ring-white/80" aria-hidden="true">
          <motion.span
            animate={running ? (module.id === 'eway' ? { x: [-44, 0] } : { scale: [0.4, 1.15, 1], rotate: [-12, 0, 0] }) : { x: 0, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Icon size={28} strokeWidth={1.9} />
          </motion.span>
        </span>
        <div className="min-w-0">
          <h3>{module.title}</h3>
          <span className="mt-1 block text-sm leading-snug">{keepTogether(module.text)}</span>
        </div>
      </div>
      <ol className="grid flex-1 gap-3 p-3 sm:grid-cols-2 sm:p-4 md:grid-cols-1 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4">
        {module.steps.map((s, i) => (
          <StepCard key={s.title} step={s} number={i + 1} module={module} active={i === step} />
        ))}
      </ol>
    </div>
  );
}

// Arrow between the invoice and a module (three-column layout only).
function SideArrow({ to, running, line, dot, color }) {
  return (
    <div className={`absolute top-14 hidden w-5 items-center xl:flex ${to === 'left' ? 'right-full' : 'left-full flex-row-reverse'}`} aria-hidden="true">
      <ChevronDown size={18} strokeWidth={2.8} className={`shrink-0 ${color} ${to === 'left' ? '-mr-2.5 rotate-90' : '-ml-2.5 -rotate-90'}`} />
      <span className={`relative h-0.5 flex-1 ${line}`}>{running && <Runner to={to} className={dot} />}</span>
    </div>
  );
}

export default function BillingCompliance() {
  const [ref, looping] = useLoop();
  const [tick, setTick] = useState(0);
  const [tab, setTab] = useState('eway');

  useEffect(() => {
    if (!looping) return undefined;
    const timer = setInterval(() => setTick((t) => (t >= LAST_TICK ? 0 : t + 1)), TICK_MS);
    return () => clearInterval(timer);
  }, [looping]);

  // Off screen or with reduced motion: everything rests in its finished state.
  const now = looping ? tick : null;
  const sending = now === SEND;
  const step = now === null ? -1 : now - FIRST_STEP;

  return (
    <section id="compliance" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div ref={ref} className="site-container">
        <SectionHead
          label="GST Compliance"
          title="E-Way Bill & E-Invoice Integration"
          tagline="From Sales Invoice to Compliance — All in One Place"
        />

        <ul className="mb-6 flex flex-wrap justify-center gap-2 lg:mb-8">
          {PROMISES.map((label, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: EASE }}
              className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-800 ring-1 ring-blue-200"
            >
              <Check size={15} strokeWidth={3} aria-hidden="true" />
              {label}
            </motion.li>
          ))}
        </ul>

        {/* Invoice first in the reading order; it moves to the middle column on wide screens */}
        <div className="grid md:grid-cols-2 md:gap-x-5 xl:grid-cols-12 xl:gap-x-10">
          <div className="relative md:col-span-2 xl:order-2 xl:col-span-2 xl:-mx-5">
            <Reveal className="h-full">
              <InvoiceHub tick={now} />
            </Reveal>
            <SideArrow to="left" running={sending} line="bg-blue-300" dot="bg-blue-600" color="text-blue-500" />
            <SideArrow to="right" running={sending} line="bg-violet-300" dot="bg-violet-600" color="text-violet-500" />
          </div>

          {/* One stem on phones, one per module on tablets and small laptops */}
          <div className="py-1 xl:hidden">
            <StemDown running={sending} />
          </div>
          <div className="hidden py-1 md:block xl:hidden">
            <StemDown running={sending} line="bg-violet-300" dot="bg-violet-600" arrow="text-violet-500" />
          </div>

          {/* Phones show one module at a time */}
          <div className="mb-3 grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1 md:hidden" role="group" aria-label="Choose a module">
            {MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setTab(m.id)}
                aria-pressed={tab === m.id}
                aria-controls={`compliance-${m.id}`}
                className={`relative min-h-11 rounded-xl px-3 text-sm font-bold ${tab === m.id ? m.tab : 'text-slate-600'}`}
              >
                {tab === m.id && (
                  <motion.span
                    layoutId="billingComplianceTab"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white ring-1 ring-slate-200"
                  />
                )}
                <span className="relative">{m.title.replace(' Module', '')}</span>
              </button>
            ))}
          </div>

          {MODULES.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.12} className={`min-w-0 xl:col-span-5 ${i === 0 ? 'xl:order-1' : 'xl:order-3'}`}>
              <Module module={m} step={step} running={sending} shown={tab === m.id} />
            </Reveal>
          ))}
        </div>

        <div className="py-1">
          <StemDown running={step === MODULES[0].steps.length} line="bg-teal-300" dot="bg-teal-600" arrow="text-teal-500" />
        </div>

        <Reveal>
          <div className="rounded-3xl border border-teal-200 bg-teal-50 p-4 sm:p-6">
            <h3 className="mb-4 text-center">Why Choose Our Integration?</h3>
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
              {BENEFITS.map(({ title, text, icon: Icon }, i) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                  className="flex"
                >
                  <article className="card-shadow-teal group flex flex-1 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left sm:block">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                      <Icon size={21} strokeWidth={2.1} />
                    </span>
                    <div className="min-w-0 sm:mt-3">
                      <h4>{title}</h4>
                      <span className="mt-1 block text-sm leading-snug text-slate-600">{text}</span>
                    </div>
                  </article>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-center gap-3 text-sm font-semibold text-blue-900">
          <span className="hidden h-px w-16 bg-blue-300 sm:block" aria-hidden="true" />
          <span>Simple</span>
          <span className="h-4 w-px bg-blue-300" aria-hidden="true" />
          <span>Secure</span>
          <span className="h-4 w-px bg-blue-300" aria-hidden="true" />
          <span>Compliant</span>
          <span className="hidden h-px w-16 bg-blue-300 sm:block" aria-hidden="true" />
        </div>

        {/* Verified Statutory Specifications & Official Portals */}
        <div className="mt-6 max-w-4xl mx-auto rounded-2xl border border-blue-100 bg-slate-50/80 px-4 py-4 sm:px-6 text-center text-xs sm:text-sm text-slate-700">
          <p className="font-semibold text-slate-900 mb-2">
            Built for Indian GST (CGST, SGST, IGST) · E-Invoice IRN &amp; QR · 8-Step E-Way Bill &amp; IRN Lifecycle
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs">
            <span className="text-slate-500 font-medium">Official documentation:</span>
            <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">
              GST Portal (gst.gov.in) <ExternalLink size={11} aria-hidden="true" />
            </a>
            <a href="https://einvoice1.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">
              e-Invoice IRP (einvoice1.gst.gov.in) <ExternalLink size={11} aria-hidden="true" />
            </a>
            <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">
              E-Way Bill Portal (ewaybillgst.gov.in) <ExternalLink size={11} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
