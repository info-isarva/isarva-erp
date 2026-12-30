'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import BankScene from './BankScene';

const SEGMENTS = ['Retail Banking', 'Corporate Banking', 'Investment Banking'];

export default function BankingHero({ onOpenModal }) {
  return (
    <section id="overview" className="relative overflow-hidden bg-blue-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="section-eyebrow mb-4">Banking &amp; Financial Services</span>
            <h1 className="mb-5 max-w-xl">Software for Banks That Serve Day and Night</h1>
            <p className="mb-7 max-w-xl">
              When you&apos;re running a banking business, it can be difficult to maintain your competitive advantage when
              customers expect around-the-clock banking services. That&apos;s why we help you streamline inefficient
              processes with strategies and solutions that grow your business, keep customers at the center of your
              organization, and help you stay ahead of the competition.
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row lg:justify-start">
              <button type="button" onClick={() => onOpenModal('demo')} className="btn-brand-primary w-full sm:w-auto">
                <span>Request Demo</span>
                <ArrowRight size={17} className="shrink-0" />
              </button>
              <Link href="/contact" className="btn-brand-secondary w-full sm:w-auto">
                <span>Contact Our Team</span>
              </Link>
            </div>

            <ul className="mt-7 flex flex-col gap-2.5 text-left sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
              {SEGMENTS.map((text) => (
                <li key={text} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Check size={16} className="shrink-0 text-brand-500" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <BankScene />
        </div>
      </div>
    </section>
  );
}
