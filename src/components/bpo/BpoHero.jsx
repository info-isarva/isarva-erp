'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import ShiftClock from './ShiftClock';

const POINTS = ['Rotating 24/7 shifts', 'Biometric and GPS attendance', 'Overtime and night allowance'];

export default function BpoHero({ onOpenModal }) {
  return (
    <section id="overview" className="relative overflow-hidden bg-brand-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="section-eyebrow mb-4">BPO Services – ITES</span>
            <h1 className="mb-5 max-w-xl">Run Every Shift, From Login to Payslip</h1>
            <p className="mb-7 max-w-xl">
              Plan day and night shifts, record who came in, add overtime and night allowance, and work out salaries in
              one system. Made for a floor that never closes.
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row lg:justify-start">
              <button type="button" onClick={() => onOpenModal('demo')} className="btn-brand-primary w-full sm:w-auto">
                <span>Book a BPO Demo</span>
                <ArrowRight size={17} className="shrink-0" />
              </button>
              <Link href="/hrms" className="btn-brand-secondary w-full sm:w-auto">
                <span>Explore HRMS</span>
              </Link>
            </div>

            <ul className="mt-7 flex flex-col gap-2.5 text-left sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
              {POINTS.map((text) => (
                <li key={text} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Check size={16} className="shrink-0 text-brand-500" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <ShiftClock />
        </div>
      </div>
    </section>
  );
}
