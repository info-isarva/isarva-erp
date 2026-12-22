'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BellRing, CalendarDays, Check, FileDown, FileSpreadsheet, Trophy, Users, Warehouse } from 'lucide-react';

// A drawn report screen that acts out one report at a time.
// `phase` counts the beats: 1 filters fill, 2 the figures appear, 3 totals show, 4 Excel is downloaded.
export const REPORT_BEATS = [600, 1400, 2600, 3800];
export const REPORT_BEATS_LIST = [REPORT_BEATS, REPORT_BEATS, REPORT_BEATS, REPORT_BEATS];

const SOFT = { duration: 0.5, ease: [0.22, 1, 0.36, 1] };

const SCREENS = [
  {
    name: 'Income and Expense',
    file: 'Income-Expense.xlsx',
    filters: [[CalendarDays, '1 Apr – 30 Sep'], [Users, 'All accounts']],
    totals: [['Income', '₹8.42L'], ['Expense', '₹5.91L'], ['Net profit', '₹2.51L'], ['Margin', '29.8%']],
  },
  {
    name: 'Party-wise P&L',
    file: 'Party-PnL.xlsx',
    filters: [[CalendarDays, 'This quarter'], [Users, 'All customers']],
    totals: [['Sales', '₹6.10L'], ['Returns', '₹0.22L'], ['Profit', '₹1.48L'], ['Margin', '24.3%']],
  },
  {
    name: 'Receivables Ageing',
    file: 'Receivables-Ageing.xlsx',
    filters: [[CalendarDays, 'As on today'], [Users, 'All customers']],
    totals: [['Outstanding', '₹3.36L'], ['Current', '₹1.40L'], ['Overdue', '₹1.96L'], ['Follow up', '4 parties']],
  },
  {
    name: 'Stock Movement',
    file: 'Stock-Movement.xlsx',
    filters: [[CalendarDays, 'This month'], [Warehouse, 'Main store']],
    totals: [['Opening', '40'], ['In', '+20'], ['Out', '−12'], ['Closing value', '₹19,200']],
  },
];

// Income and Expense: income and expense bars for six months
const MONTHS = [
  ['Apr', 62, 48], ['May', 70, 52], ['Jun', 58, 47], ['Jul', 80, 55], ['Aug', 74, 50], ['Sep', 92, 58],
];

function IncomeBody({ phase }) {
  const grown = phase >= 2;
  return (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center gap-4 text-xs font-semibold text-slate-500">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-billsoft" />Income</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-300" />Expense</span>
        <span className="ml-auto text-emerald-600">{grown ? '▲ 18% vs last period' : ''}</span>
      </div>
      <div className="flex grow items-end gap-2 border-b border-slate-200 sm:gap-3">
        {MONTHS.map(([month, income, expense], i) => (
          <div key={month} className="flex h-full grow flex-col justify-end">
            <div className="flex h-full items-end justify-center gap-1">
              <motion.span
                className="w-1/3 rounded-t-md bg-billsoft"
                initial={false}
                animate={{ height: grown ? `${income}%` : '4%' }}
                transition={{ ...SOFT, delay: grown ? i * 0.08 : 0 }}
              />
              <motion.span
                className="w-1/3 rounded-t-md bg-slate-300"
                initial={false}
                animate={{ height: grown ? `${expense}%` : '4%' }}
                transition={{ ...SOFT, delay: grown ? i * 0.08 + 0.05 : 0 }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2 text-center text-xs text-slate-400 sm:gap-3">
        {MONTHS.map(([month]) => <span key={month} className="grow">{month}</span>)}
      </div>
    </div>
  );
}

// Party-wise P&L: rows sort themselves by margin
const PARTIES = [
  { name: 'Sri Ganesh Traders', sales: '₹1.92L', profit: '₹38.4K', margin: 20 },
  { name: 'Metro Retail', sales: '₹1.40L', profit: '₹43.4K', margin: 31 },
  { name: 'City Mart', sales: '₹1.65L', profit: '₹29.7K', margin: 18 },
  { name: 'Anand Stores', sales: '₹1.13L', profit: '₹36.2K', margin: 32 },
];

function PartyBody({ phase }) {
  const sorted = phase >= 2;
  const rows = sorted ? [...PARTIES].sort((a, b) => b.margin - a.margin) : PARTIES;
  return (
    <div className="flex h-full flex-col text-xs sm:text-sm">
      <div className="grid grid-cols-12 gap-2 border-b border-slate-200 pb-2 font-semibold text-slate-400">
        <span className="col-span-5">Party</span>
        <span className="col-span-3 text-right">Sales</span>
        <span className="col-span-2 text-right">Profit</span>
        <span className={`col-span-2 text-right transition-colors duration-300 ${sorted ? 'text-billsoft' : ''}`}>Margin</span>
      </div>
      {rows.map((party, i) => {
        const best = sorted && i === 0;
        return (
          <motion.div
            key={party.name}
            layout
            transition={SOFT}
            className={`grid grid-cols-12 items-center gap-2 rounded-lg px-1 py-2 ${best ? 'bg-emerald-50' : ''}`}
          >
            <span className="col-span-5 flex min-w-0 items-center gap-1.5 font-semibold text-slate-800">
              {best && <Trophy size={13} className="shrink-0 text-emerald-600" />}
              <span className="truncate">{party.name}</span>
            </span>
            <span className="col-span-3 text-right text-slate-600">{party.sales}</span>
            <span className="col-span-2 text-right text-slate-600">{party.profit}</span>
            <span className={`col-span-2 text-right font-bold ${best ? 'text-emerald-600' : 'text-slate-800'}`}>{party.margin}%</span>
          </motion.div>
        );
      })}
    </div>
  );
}

// Receivables Ageing: dues drop into four age buckets; the oldest needs a follow-up
const BUCKETS = [
  { label: '0–30 days', amount: '₹1.40L', height: 88, color: 'bg-emerald-400' },
  { label: '31–60', amount: '₹0.92L', height: 60, color: 'bg-amber-300' },
  { label: '61–90', amount: '₹0.58L', height: 40, color: 'bg-orange-400' },
  { label: '90+ days', amount: '₹0.46L', height: 32, color: 'bg-rose-500' },
];

function AgeingBody({ phase }) {
  const filled = phase >= 2;
  return (
    <div className="flex h-full flex-col">
      <div className="flex grow items-end gap-3 border-b border-slate-200 sm:gap-4">
        {BUCKETS.map(({ label, amount, height, color }, i) => (
          <div key={label} className="relative flex h-full grow flex-col items-center justify-end">
            <motion.span
              className="mb-1 text-xs font-bold text-slate-700"
              initial={false}
              animate={{ opacity: filled ? 1 : 0 }}
              transition={{ ...SOFT, delay: filled ? 0.2 + i * 0.12 : 0 }}
            >
              {amount}
            </motion.span>
            <motion.span
              className={`w-full rounded-t-lg ${color}`}
              initial={false}
              animate={{ height: filled ? `${height}%` : '3%' }}
              transition={{ ...SOFT, delay: filled ? i * 0.12 : 0 }}
            />
            <AnimatePresence>
              {i === BUCKETS.length - 1 && phase >= 3 && (
                <motion.span
                  key="follow"
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={SOFT}
                  className="absolute right-0 top-0 flex items-center gap-1 whitespace-nowrap rounded-full bg-rose-50 px-2 py-1 text-xs font-bold text-rose-600 ring-1 ring-rose-200"
                >
                  <BellRing size={12} />
                  Follow up
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-3 text-center text-xs text-slate-400 sm:gap-4">
        {BUCKETS.map(({ label }) => <span key={label} className="grow">{label}</span>)}
      </div>
    </div>
  );
}

// Stock Movement: each document adds a row and moves the running balance
const MOVES = [
  { doc: 'PUR-221', type: 'Purchase', qty: '+20', balance: 60, tone: 'text-emerald-600' },
  { doc: 'INV-1042', type: 'Sale', qty: '−5', balance: 55, tone: 'text-rose-600' },
  { doc: 'TRF-08', type: 'Transfer out', qty: '−6', balance: 49, tone: 'text-rose-600' },
  { doc: 'ADJ-03', type: 'Adjustment', qty: '−1', balance: 48, tone: 'text-rose-600' },
];

function StockBody({ phase }) {
  const shown = phase >= 2 ? MOVES.length : 0;
  return (
    <div className="flex h-full flex-col text-xs sm:text-sm">
      <div className="grid grid-cols-12 gap-2 border-b border-slate-200 pb-2 font-semibold text-slate-400">
        <span className="col-span-3">Doc</span>
        <span className="col-span-4">Type</span>
        <span className="col-span-2 text-right">Qty</span>
        <span className="col-span-3 text-right">Balance</span>
      </div>
      <div className="grid grid-cols-12 gap-2 py-2 text-slate-400">
        <span className="col-span-7">Opening · Rice 5 kg</span>
        <span className="col-span-5 text-right font-semibold">40</span>
      </div>
      {MOVES.map((move, i) => (
        <motion.div
          key={move.doc}
          className="grid grid-cols-12 items-center gap-2 border-t border-slate-100 py-2"
          initial={false}
          animate={{ opacity: i < shown ? 1 : 0, x: i < shown ? 0 : -12 }}
          transition={{ ...SOFT, delay: i < shown ? i * 0.22 : 0 }}
        >
          <span className="col-span-3 font-semibold text-billsoft">{move.doc}</span>
          <span className="col-span-4 truncate text-slate-600">{move.type}</span>
          <span className={`col-span-2 text-right font-bold ${move.tone}`}>{move.qty}</span>
          <span className="col-span-3 text-right font-bold text-slate-800">{move.balance}</span>
        </motion.div>
      ))}
    </div>
  );
}

const BODIES = [IncomeBody, PartyBody, AgeingBody, StockBody];

export default function ReportScene({ step, phase }) {
  const screen = SCREENS[step];
  const Body = BODIES[step];
  const exported = phase >= 4;

  return (
    <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white card-shadow-blue" role="img" aria-label={`${screen.name} report with filters, totals and PDF or Excel export`}>
      {/* Window bar */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 truncate text-xs font-semibold text-slate-500">
          Reports <span className="text-slate-300">/</span> <span className="text-billsoft">{screen.name}</span>
        </span>
      </div>

      <div className="p-4 sm:p-5" aria-hidden="true">
        {/* Filters fill in first */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {screen.filters.map(([Icon, label], i) => {
            const on = phase >= 1;
            return (
              <motion.span
                key={`${step}-${label}`}
                initial={false}
                animate={{ opacity: on ? 1 : 0.55 }}
                transition={{ ...SOFT, delay: on ? i * 0.15 : 0 }}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-500 ${on ? 'border-blue-200 bg-blue-50 text-billsoft' : 'border-dashed border-slate-300 text-slate-400'}`}
              >
                <Icon size={13} />
                {on ? label : 'Select…'}
              </motion.span>
            );
          })}
          <span className={`ml-auto rounded-lg px-3 py-1.5 text-xs font-bold text-white transition-colors duration-500 ${phase >= 1 ? 'bg-billsoft' : 'bg-slate-300'}`}>
            Apply
          </span>
        </div>

        {/* Report body: same height for every report so the screen never jumps */}
        <div className="h-48 sm:h-52">
          <Body phase={phase} />
        </div>

        {/* Totals */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {screen.totals.map(([label, value], i) => (
            <motion.div
              key={`${step}-${label}`}
              initial={false}
              animate={{ opacity: phase >= 3 ? 1 : 0.35, y: phase >= 3 ? 0 : 4 }}
              transition={{ ...SOFT, delay: phase >= 3 ? i * 0.1 : 0 }}
              className="rounded-xl bg-slate-50 px-3 py-2"
            >
              <span className="block text-xs text-slate-500">{label}</span>
              <span className="block text-sm font-bold text-slate-900 sm:text-base">{phase >= 3 ? value : '—'}</span>
            </motion.div>
          ))}
        </div>

        {/* Export */}
        <div className="relative mt-4 flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-rose-600">
            <FileDown size={14} />
            PDF
          </span>
          <motion.span
            animate={{ scale: phase === 4 ? [1, 0.9, 1] : 1 }}
            transition={{ duration: 0.35 }}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors duration-300 ${exported ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-200 text-emerald-600'}`}
          >
            <FileSpreadsheet size={14} />
            Excel
          </motion.span>
          <AnimatePresence>
            {exported && (
              <motion.span
                key={screen.file}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="ml-auto flex min-w-0 items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700"
              >
                <Check size={13} className="shrink-0" />
                <span className="truncate">{screen.file}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
