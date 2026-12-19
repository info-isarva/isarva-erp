'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  ShoppingBag,
  Package,
  Building2,
  Briefcase,
  Users,
  Database,
  Landmark,
  Calculator,
  CheckCircle2,
  BookOpen,
  Scale,
  BarChart3,
  FileText,
  TrendingUp,
  HandCoins,
  Wallet,
  Percent,
  PieChart,
  LayoutDashboard,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Reveal, SectionHead, useLoop } from './shared';

// Full class strings so Tailwind keeps them.
const TONES = {
  blue: { icon: 'bg-blue-100 text-blue-600', pill: 'bg-blue-50 text-blue-700 ring-blue-200', line: 'bg-blue-300', dot: 'bg-blue-500' },
  violet: { icon: 'bg-violet-100 text-violet-600', pill: 'bg-violet-50 text-violet-700 ring-violet-200', line: 'bg-violet-300', dot: 'bg-violet-500' },
  amber: { icon: 'bg-amber-100 text-amber-600', pill: 'bg-amber-50 text-amber-800 ring-amber-200', line: 'bg-amber-300', dot: 'bg-amber-500' },
  emerald: { icon: 'bg-emerald-100 text-emerald-600', pill: 'bg-emerald-50 text-emerald-700 ring-emerald-200', line: 'bg-emerald-300', dot: 'bg-emerald-500' },
  rose: { icon: 'bg-rose-100 text-rose-600', pill: 'bg-rose-50 text-rose-700 ring-rose-200', line: 'bg-rose-300', dot: 'bg-rose-500' },
  purple: { icon: 'bg-purple-100 text-purple-600', pill: 'bg-purple-50 text-purple-700 ring-purple-200', line: 'bg-purple-300', dot: 'bg-purple-500' },
  sky: { icon: 'bg-sky-100 text-sky-600', pill: 'bg-sky-50 text-sky-700 ring-sky-200', line: 'bg-sky-300', dot: 'bg-sky-500' },
  orange: { icon: 'bg-orange-100 text-orange-600', pill: 'bg-orange-50 text-orange-700 ring-orange-200', line: 'bg-orange-300', dot: 'bg-orange-500' },
  green: { icon: 'bg-green-100 text-green-600', pill: 'bg-green-50 text-green-700 ring-green-200', line: 'bg-green-300', dot: 'bg-green-500' },
};

const MODULES = [
  { name: 'Sales', icon: ShoppingCart, tone: 'blue', flow: 'Invoice & Payment Data', items: ['Customer Invoices', 'Sales Orders', 'Credit Notes', 'Receipts / Payments'] },
  { name: 'Purchase', icon: ShoppingBag, tone: 'violet', flow: 'Vendor Bills & Payments', items: ['Purchase Invoices', 'Purchase Orders', 'Debit Notes', 'Supplier Payments'] },
  { name: 'Inventory', icon: Package, tone: 'amber', flow: 'Inventory Valuation (COGS)', items: ['Stock Movements', 'Goods Receipts (GRN)', 'Stock Valuation', 'Inventory Adjustments'] },
  { name: 'Fixed Assets', icon: Building2, tone: 'emerald', flow: 'Asset Entries & Depreciation', items: ['Asset Purchase', 'Depreciation', 'Asset Disposal', 'Revaluation'] },
  { name: 'Projects', icon: Briefcase, tone: 'rose', flow: 'Project Costs & Revenue', items: ['Project Expenses', 'Time Costing', 'Project Invoicing', 'Profitability'] },
  { name: 'HR & Payroll', icon: Users, tone: 'purple', flow: 'Payroll Journal Entries', items: ['Employee Salaries', 'Payroll Liabilities', 'Benefits & Deductions', 'Statutory Contributions'] },
];

const MASTER = ['Chart of Accounts', 'Customers & Suppliers', 'Items / Products', 'Cost Centers & Departments', 'Tax Settings (GST / VAT)'];
const BANKING = ['Bank Accounts', 'Bank Transactions', 'Bank Reconciliation', 'Payment Matching', 'Automated Bank Feeds (Optional)'];

const ENGINE = [
  'Automatically creates journal entries',
  'Keeps all financial transactions in real-time',
  'Maintains accurate ledgers and balances',
  'Supports multi-currency, multi-company, multi-country',
  'Complies with India (GST) and Saudi Arabia (VAT/ZATCA)',
];

const OUTPUTS = [
  { title: 'General Ledger', icon: BookOpen, tone: 'blue', text: 'All journal entries, account balances and detailed transactions' },
  { title: 'Trial Balance', icon: Scale, tone: 'violet', text: 'Verifies the accuracy of all accounts' },
  { title: 'Profit & Loss', icon: BarChart3, tone: 'emerald', text: 'Income and expenses to track business performance' },
  { title: 'Balance Sheet', icon: FileText, tone: 'orange', text: 'Assets, liabilities and equity position' },
  { title: 'Cash Flow', icon: TrendingUp, tone: 'sky', text: 'Operating, investing and financing cash flows' },
  { title: 'Receivables', icon: HandCoins, tone: 'rose', text: 'Customer aging, statements and collections' },
  { title: 'Payables', icon: Wallet, tone: 'purple', text: 'Supplier aging, statements and payments' },
  { title: 'Tax Reports', icon: Percent, tone: 'green', text: 'GST (India) / VAT (Saudi Arabia) reports and filings' },
  { title: 'Fixed Assets', icon: Building2, tone: 'amber', text: 'Asset register, depreciation and disposal reports' },
  { title: 'Management Reports', icon: PieChart, tone: 'sky', text: 'Custom financial reports and dashboards' },
  { title: 'Custom Reports & Dashboards', icon: LayoutDashboard, tone: 'blue' },
];

// Vertical connector with a dot travelling down it.
function FlowDown({ looping, dot = 'bg-blue-500', line = 'bg-blue-200', delay = 0, className = 'h-8', arrow = false }) {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className={`relative w-0.5 ${line} ${className}`}>
        {looping && (
          <motion.span
            className={`absolute left-1/2 -ml-1 h-2 w-2 rounded-full ${dot}`}
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2, delay, ease: 'easeIn' }}
          />
        )}
      </div>
      {arrow && <ChevronDown size={16} strokeWidth={2.6} className="-mt-1.5 text-blue-400" />}
    </div>
  );
}

// Horizontal connector between the side cards and the engine (desktop only).
function FlowSide({ label, twoWay = false, looping }) {
  return (
    <div className="hidden w-36 shrink-0 flex-col items-center justify-center gap-2 px-1 lg:flex" aria-hidden="true">
      <span className="text-center text-xs font-semibold text-slate-600">{label}</span>
      <div className="flex w-full items-center text-blue-400">
        {twoWay && <ChevronLeft size={16} strokeWidth={2.6} className="-mr-1.5 shrink-0" />}
        <div className="relative h-0.5 flex-1 bg-blue-200">
          {looping && (
            <motion.span
              className="absolute top-1/2 -mt-1 -ml-1 h-2 w-2 rounded-full bg-blue-500"
              animate={twoWay ? { left: ['0%', '100%', '0%'] } : { left: ['0%', '100%'], opacity: [0, 1, 0] }}
              transition={{ duration: twoWay ? 3 : 1.6, repeat: Infinity, repeatDelay: twoWay ? 0.3 : 0.8, ease: 'easeInOut' }}
            />
          )}
        </div>
        <ChevronRight size={16} strokeWidth={2.6} className="-ml-1.5 shrink-0" />
      </div>
    </div>
  );
}

function IconTile({ icon: Icon, tone, size = 'h-10 w-10', iconSize = 20 }) {
  return (
    <span className={`flex ${size} shrink-0 items-center justify-center rounded-xl ${TONES[tone].icon}`}>
      <Icon size={iconSize} strokeWidth={2.2} />
    </span>
  );
}

function BulletList({ items, dot }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-snug text-slate-600">
          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SideCard({ icon, tone, title, items, chip }) {
  return (
    <article className="card-shadow-blue h-full rounded-2xl border border-slate-200 bg-white p-5 text-left">
      <div className="flex items-center gap-3">
        <IconTile icon={icon} tone={tone} size="h-12 w-12" iconSize={22} />
        <h3>{title}</h3>
      </div>
      <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 lg:hidden ${TONES[tone].pill}`}>{chip}</span>
      <BulletList items={items} dot={TONES[tone].dot} />
    </article>
  );
}

function Engine({ looping }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!looping) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % ENGINE.length), 1800);
    return () => clearInterval(t);
  }, [looping]);

  return (
    <article className="relative h-full rounded-3xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-5 text-left card-shadow-blue sm:p-6">
      {looping && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-3xl ring-2 ring-blue-300"
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <div className="flex items-center gap-4">
        <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white" aria-hidden="true">
          <Calculator size={30} strokeWidth={2} />
          <span className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 ring-2 ring-blue-100">
            <Database size={15} strokeWidth={2.4} />
          </span>
        </span>
        <div className="min-w-0">
          <h3>Accounting Module</h3>
          <span className="mt-0.5 block text-sm font-semibold text-blue-600">Central Financial Engine</span>
        </div>
      </div>
      <ul className="mt-4 space-y-1">
        {ENGINE.map((point, i) => (
          <li
            key={point}
            className={`flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm leading-snug text-slate-700 transition-colors duration-500 ${
              looping && i === active ? 'bg-blue-100/70' : 'bg-transparent'
            }`}
          >
            <CheckCircle2 size={17} strokeWidth={2.4} className="mt-px shrink-0 text-blue-600" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function BillingAccounting() {
  const [ref, looping] = useLoop();

  return (
    <section id="accounting" className="scroll-mt-20 bg-slate-50 section-padding-sm !py-10 lg:!py-14">
      <div ref={ref} className="site-container">
        <SectionHead
          label="Accounting"
          title="How Accounting Module Works"
          tagline="Automatically integrates with your business modules to create a complete financial ecosystem"
        />

        {/* Source modules */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {MODULES.map((m, i) => {
            const tone = TONES[m.tone];
            return (
              <Reveal key={m.name} delay={i * 0.06} className="flex flex-col">
                <article className="card-shadow-blue flex-1 rounded-2xl border border-slate-200 bg-white p-4 text-left">
                  <IconTile icon={m.icon} tone={m.tone} />
                  <h3 className="mt-3">{m.name}</h3>
                  <BulletList items={m.items} dot={tone.dot} />
                </article>
                <div className="flex flex-col items-center">
                  <span className={`h-3 w-0.5 ${tone.line}`} aria-hidden="true" />
                  <span className={`rounded-full px-3 py-1 text-center text-xs font-semibold ring-1 ${tone.pill}`}>{m.flow}</span>
                  <div className="hidden lg:block">
                    <FlowDown looping={looping} dot={tone.dot} line={tone.line} delay={i * 0.25} className="h-6" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Merge line: every module feeds the engine */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <span
            className="absolute top-0 h-0.5 bg-blue-200"
            style={{ left: 'calc((100% - 5rem) / 12)', right: 'calc((100% - 5rem) / 12)' }}
          />
        </div>
        <div className="py-1">
          <FlowDown looping={looping} arrow />
        </div>

        {/* Master data → engine ⇄ banking */}
        <div className="grid gap-4 sm:grid-cols-2 lg:flex lg:items-center lg:gap-0">
          <Reveal className="order-2 lg:order-none lg:w-1/4">
            <SideCard icon={Database} tone="sky" title="Master Data" items={MASTER} chip="Master Setup → Accounting" />
          </Reveal>
          <FlowSide label="Master Setup" looping={looping} />
          <Reveal delay={0.1} className="order-1 sm:col-span-2 lg:order-none lg:flex-1">
            <Engine looping={looping} />
          </Reveal>
          <FlowSide label="Bank Transactions" twoWay looping={looping} />
          <Reveal delay={0.2} className="order-3 lg:order-none lg:w-1/4">
            <SideCard icon={Landmark} tone="blue" title="Banking" items={BANKING} chip="Bank Transactions ⇄ Accounting" />
          </Reveal>
        </div>

        <div className="py-1">
          <FlowDown looping={looping} delay={0.6} arrow />
        </div>

        {/* Outputs */}
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6">
            <div className="text-center">
              <h3>Accounting Outputs &amp; Reports</h3>
              <div className="mt-1 flex items-center justify-center gap-3">
                <span className="hidden h-px w-8 bg-slate-300 sm:block" aria-hidden="true" />
                <span className="text-sm text-slate-600">Real-time financial insights for better decision making</span>
                <span className="hidden h-px w-8 bg-slate-300 sm:block" aria-hidden="true" />
              </div>
            </div>
            <ul className="-m-1.5 mt-3.5 flex flex-wrap justify-center">
              {OUTPUTS.map((o, i) => (
                <motion.li
                  key={o.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full p-1.5 sm:w-1/3 md:w-1/4 lg:w-1/6"
                >
                  <article className="card-shadow-blue flex flex-1 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left sm:block">
                    <IconTile icon={o.icon} tone={o.tone} />
                    <div className="min-w-0 sm:mt-3">
                      <h4>{o.title}</h4>
                      {o.text && <span className="mt-1 block text-sm leading-snug text-slate-600">{o.text}</span>}
                    </div>
                  </article>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
