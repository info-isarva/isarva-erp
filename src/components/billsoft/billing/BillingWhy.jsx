'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal, SectionHead } from './shared';

const POINTS = [
  'Easy billing with GST, barcode, and ready invoice templates',
  'Full sales and purchase flow — from quote to payment',
  'Live stock and multi-branch control',
  'Clear dashboard with trends, P&L, and AI insights',
  'Share invoices on Email and WhatsApp; sync with Tally when needed',
];

export default function BillingWhy() {
  return (
    <section id="why-isarva" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Why Isarva Billing Software"
          title="Why Isarva Is the Smart Choice for Small Businesses"
          tagline="Simple to start, strong enough to grow with you."
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ clipPath: 'inset(12% 12% 12% 12% round 24px)', opacity: 0.4 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/images/hero-billsoft.jpg"
              alt="Billing dashboard and a sales invoice open on two laptops in an office"
              width={1200}
              height={896}
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="h-auto w-full rounded-3xl"
            />
          </motion.div>

          <div className="text-left">
            <Reveal>
              <p className="mb-6">
                Isarva Billing Software helps small and mid-size businesses manage daily billing without confusion. You
                get sales, purchase, stock, payments, and reports in one place — so your team spends less time on
                paperwork and more time on customers.
              </p>
            </Reveal>

            <ul className="mb-6">
              {POINTS.map((point, i) => (
                <Reveal key={point} as="li" delay={i * 0.1} y={16} className="flex items-start gap-3.5 border-b border-slate-200 py-3.5 last:border-b-0">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="12" className="fill-billsoft" />
                    <motion.path
                      d="M7 12.5l3.4 3.4L17 9"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.35 + i * 0.12 }}
                    />
                  </svg>
                  <span className="text-base font-medium text-slate-800">{point}</span>
                </Reveal>
              ))}
            </ul>

            <Link href="/why-choose-us" className="btn-brand-outline">
              <span>See Why Businesses Choose Isarva</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
