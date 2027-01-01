'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight, ArrowRight, Boxes, Check, Download, Eye, FileDown, FolderOpen, Landmark, Share2,
  ShieldCheck, ShoppingCart, Sigma, SlidersHorizontal, TrendingUp, Users, Wallet,
} from 'lucide-react';
import ReportScene, { REPORT_BEATS_LIST } from './ReportScene';
import { LazyVisual, Reveal, SectionHead, useBeats } from './shared';

const WHY = {
  title: 'Why these reports matter',
  intro: ['Owners, accounts, and warehouse teams work from the same live figures.', 'Each report opens with filters, totals, and export, so review stays fast.'],
  points: [
    { icon: TrendingUp, text: 'See profit, spending, and customer-wise margin without extra sheets' },
    { icon: Wallet, text: 'Track who owes you, how overdue the balance is, and who needs follow-up' },
    { icon: ArrowLeftRight, text: 'Follow every stock in and out by item and warehouse' },
    { icon: Share2, text: 'Share the same figures as PDF or Excel with your team and accountant' },
  ],
};

const DECIDE = {
  title: 'Reports that help you decide',
  intro: ['The reports below answer the questions customers ask every week.', 'Open any one, set the dates, and review the result on screen.'],
};

const REPORTS = [
  {
    title: 'Income and Expense',
    text: ['See what the business earned, what it spent, and what profit is left for any date range.', 'Compare with the period before, review month by month, and open any account to see its entries.'],
    points: ['Income, expenses, net profit, and margin in one view', 'Monthly chart and account-wise breakup, ready to export as PDF or Excel'],
  },
  {
    title: 'Party-wise P&L',
    text: ['See sales, returns, cost of goods, profit, and margin for each customer.', 'Use it to know which parties are truly profitable after cost and returns.'],
    points: ['Filter by customer and dates, then sort any column', 'Profit and margin by party, ready to export as PDF or Excel'],
  },
  {
    title: 'Receivables Ageing',
    text: ['See outstanding customer balances grouped by age, so collections stay on time.', 'Spot overdue amounts quickly and follow up before cash gets stuck.'],
    points: ['Outstanding amount by customer, split into age buckets', 'Clear view of current dues and older unpaid balances'],
  },
  {
    title: 'Stock Movement',
    text: ['See every stock in and out, by item and warehouse, with the document that caused it.', 'Use it to check sales, purchases, returns, transfers, and adjustments in one running history.'],
    points: ['Movement with running balance and closing value', 'Filter by dates and warehouse, then export as PDF or Excel'],
  },
];

const HOW = {
  title: 'How teams use the reports',
  intro: ['Open the report hub, pick the report you need, then filter and export.', 'The same screen works for daily follow-up and month-end review.'],
  steps: [
    { icon: FolderOpen, text: 'Open the report that matches the question' },
    { icon: SlidersHorizontal, text: 'Set date range, party, warehouse, or status' },
    { icon: Eye, text: 'Review totals, balances, and key rows on screen' },
    { icon: Download, text: 'Download PDF or Excel and share with your team' },
  ],
};

const MORE = {
  title: 'More reports for daily decisions',
  intro: ['Many more reports are ready in the same hub, so every daily and month-end decision stays simple.', 'Open Selling, Buying, Stock, or Accounts and review the figures that match the question in front of you.'],
  points: [
    { icon: ShoppingCart, text: 'Sales, purchase, payment, and expense registers with balances' },
    { icon: Users, text: 'Party statements, payables ageing, and product-wise sales' },
    { icon: Boxes, text: 'Stock summary, valuation, low stock, and warehouse position' },
    { icon: Landmark, text: 'Profit & Loss, Balance Sheet, Cash Flow, and tax summary' },
  ],
};

const ONE_PLACE = {
  title: 'One place for daily and month-end review',
  intro: ['Selling, buying, stock, and accounts reports sit in the same report hub.', 'Teams filter, review, and export without moving figures into separate sheets.'],
  points: [
    { icon: SlidersHorizontal, text: 'Date, party, and warehouse filters on operational reports' },
    { icon: Sigma, text: 'Totals on screen before you download' },
    { icon: FileDown, text: 'PDF for print and sharing, Excel for further analysis' },
    { icon: ShieldCheck, text: 'Role permissions so each user sees the reports they are allowed to open' },
  ],
};

const STAY = 6000; // ms each report stays on screen

// Which "how teams use" step the screen is acting out
const stepOf = (phase) => (phase >= 4 ? 3 : phase >= 2 ? 2 : phase >= 1 ? 1 : 0);

export default function BillingReports({ onOpenDemoModal }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const [ref, phase, playing] = useBeats(active, REPORT_BEATS_LIST);
  const moving = playing && !hovering && !picked;
  const current = stepOf(phase);

  // Moves on by itself until a report is pointed at; a click or tap keeps that report open.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % REPORTS.length), STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  const choose = (i) => {
    setPicked(true);
    setActive(i);
  };

  return (
    <section id="reports" className="scroll-mt-20 bg-slate-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Powerful Reports"
          title="Powerful reports for every billing decision"
          intro
          tagline="Isarva Billing Software turns daily sales, purchases, stock, and collections into clear reports."
        />
        <Reveal className="mx-auto mb-8 max-w-3xl text-center">
          <p>Filter by date, party, and warehouse, then download PDF or Excel in one click.</p>
        </Reveal>

        {/* Why these reports matter: intro on a blue panel, the four reasons beside it */}
        <Reveal className="mb-10 grid overflow-hidden rounded-3xl border border-blue-100 bg-white text-left card-shadow-blue lg:mb-14 lg:grid-cols-12">
          <div className="pre-footer-cta-dark flex flex-col justify-center bg-gradient-to-br from-billsoft to-blue-800 p-6 sm:p-8 lg:col-span-4">
            <h3 className="mb-3">{WHY.title}</h3>
            <Lines lines={WHY.intro} />
          </div>
          <ul className="grid grid-cols-1 gap-px bg-slate-100 sm:grid-cols-2 lg:col-span-8">
            {WHY.points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 bg-white p-5 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-billsoft">
                  <Icon size={19} />
                </span>
                <span className="pt-1.5 text-base font-semibold text-slate-800">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Reports that help you decide: the four reports and the live screen */}
        <BlockHead title={DECIDE.title} lines={DECIDE.intro} />

        {/* Phones and tablets: report switches above the screen */}
        <div className="mb-4 grid grid-cols-2 gap-2 lg:hidden" role="tablist" aria-label="Reports">
          {REPORTS.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => choose(i)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors duration-300 ${i === active ? 'border-billsoft bg-billsoft text-white' : 'border-slate-200 bg-white text-slate-700'}`}
            >
              {title}
            </button>
          ))}
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <ul className="hidden lg:col-span-5 lg:flex lg:flex-col" onPointerLeave={() => setHovering(false)}>
            {REPORTS.map(({ title, text, points }, i) => {
              const isActive = i === active;
              return (
                <li key={title} className="relative border-b border-slate-200">
                  <h3 className="pt-4">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return;
                        setHovering(true);
                        setActive(i);
                      }}
                      onClick={() => choose(i)}
                      className={`flex w-full items-center gap-3 text-left transition-opacity duration-300 ${isActive ? '' : 'opacity-70 hover:opacity-100'}`}
                    >
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors duration-300 ${isActive ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'}`}>
                        {i + 1}
                      </span>
                      {title}
                    </button>
                  </h3>
                  <motion.div
                    initial={false}
                    animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden pl-11"
                  >
                    <ReportDetails text={text} points={points} />
                  </motion.div>
                  <div className="h-4" />
                  {isActive && (
                    <motion.span
                      key={moving ? 'running' : 'held'}
                      initial={{ scaleX: moving ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: moving ? STAY / 1000 : 0, ease: 'linear' }}
                      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-billsoft"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div ref={ref} className="lg:col-span-7">
            <div className="mx-auto max-w-xl lg:max-w-none">
              <LazyVisual className="min-h-96">
                <ReportScene step={active} phase={phase} />
              </LazyVisual>
            </div>
          </div>

          {/* Phones and tablets: details of the open report under the screen */}
          <div className="mt-5 text-left lg:hidden" aria-live="polite">
            <h3 className="mb-1">{REPORTS[active].title}</h3>
            <ReportDetails text={REPORTS[active].text} points={REPORTS[active].points} />
          </div>
        </div>

        {/* How teams use the reports: each step lights up as the screen acts it out */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 lg:mt-12">
          <BlockHead title={HOW.title} lines={HOW.intro} />
          <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span className="absolute left-12 right-12 top-6 hidden h-0.5 bg-slate-200 lg:block" aria-hidden="true">
              <motion.span
                className="block h-full origin-left bg-billsoft"
                initial={false}
                animate={{ scaleX: current / (HOW.steps.length - 1) }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            {HOW.steps.map(({ icon: Icon, text }, i) => {
              const lit = i <= current;
              return (
                <li key={text} className="relative flex items-start gap-3 text-left lg:flex-col lg:items-center lg:text-center">
                  <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 transition-colors duration-500 ${lit ? 'border-billsoft bg-billsoft text-white' : 'border-slate-200 bg-white text-slate-400'}`}>
                    <Icon size={20} />
                    <span className={`absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold transition-colors duration-500 ${lit ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>
                      {i + 1}
                    </span>
                  </span>
                  <span className="pt-2.5 text-base font-semibold text-slate-800 lg:pt-0">{text}</span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* More reports and One place, side by side */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel block={MORE} tone="blue" />
          <Panel block={ONE_PLACE} tone="indigo" />
        </div>

        <div className="mt-8 flex justify-center">
          <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
            <span>See the Reports in a Demo</span>
            <ArrowRight size={17} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Two intro lines, each on its own line from tablets up
function Lines({ lines }) {
  return (
    <p>
      {lines[0]} <br className="hidden sm:inline" />
      {lines[1]}
    </p>
  );
}

function BlockHead({ title, lines }) {
  return (
    <Reveal className="mx-auto mb-6 max-w-3xl text-center lg:mb-8">
      <h3 className="mb-2">{title}</h3>
      <Lines lines={lines} />
    </Reveal>
  );
}

const TONES = {
  blue: { icon: 'bg-blue-50 text-billsoft', shadow: 'card-shadow-blue' },
  indigo: { icon: 'bg-indigo-50 text-indigo-600', shadow: 'card-shadow-indigo' },
};

function Panel({ block, tone }) {
  const { icon, shadow } = TONES[tone];
  return (
    <Reveal className={`h-full rounded-3xl border border-slate-200 bg-white p-6 text-left sm:p-8 ${shadow}`}>
      <h3 className="mb-2">{block.title}</h3>
      <Lines lines={block.intro} />
      <ul className="mt-5 flex flex-col gap-3">
        {block.points.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-3">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${icon}`}>
              <Icon size={17} />
            </span>
            <span className="pt-1.5 text-base font-semibold text-slate-800">{text}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function ReportDetails({ text, points }) {
  return (
    <span className="block pb-1 pt-2">
      <span className="block text-slate-600">{text[0]} {text[1]}</span>
      <span className="mt-3 flex flex-col gap-2">
        {points.map((point) => (
          <span key={point} className="flex items-start gap-2 text-sm font-semibold text-slate-800">
            <Check size={16} className="mt-0.5 shrink-0 text-billsoft" />
            {point}
          </span>
        ))}
      </span>
    </span>
  );
}
