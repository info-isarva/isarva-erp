'use client';

import React from 'react';
import { Zap, CheckCircle2, CreditCard, Bike, Wallet, Smartphone } from 'lucide-react';
import PosPhoneScreen from './PosPhoneScreen';

export default function PosMobile({ countryCode = 'IN' }) {
  const isSaudi = countryCode === 'SA';

  return (
    <section id="mobile-pos" className="section-padding bg-white scroll-mt-20">
      <div className="site-container">
        <div className="card-shadow-emerald rounded-3xl bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/80 border border-emerald-200/80 p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Content Column */}
            <div data-aos="fade-right" data-aos-duration="700" className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-[#059669] font-bold text-xs mb-4">
                Browser-Based Waiter &amp; Rider Mobile Screens
              </div>

              <h2 className="mb-4">
                Take Orders Tableside &amp;{' '}
                <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
                  Dispatch Own Riders
                </span>
              </h2>

              <p className="mb-6 max-w-xl">
                {isSaudi
                  ? 'Works right in the browser on any Android tablet, iPad, or smartphone — no special app install needed. Waiters fire orders tableside and accept mada/Apple Pay/STC Pay, while delivery riders log in with a 4-digit PIN on their phone to see assigned orders, tap Start Delivery / Mark Delivered, and reconcile COD cash in SAR.'
                  : 'Works right in the browser on any Android tablet, iPad, or smartphone — no special app install needed. Waiters fire orders tableside and accept card or UPI payments, while delivery riders log in with a 4-digit PIN on their phone to see assigned orders, tap Start Delivery / Mark Delivered, and reconcile COD cash.'}
              </p>

              {/* 6 Quick Highlight Points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl text-left">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-emerald-200/60 shadow-2xs">
                  <Smartphone size={18} className="text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">Any Tablet or Phone Browser</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-emerald-200/60 shadow-2xs">
                  <Zap size={18} className="text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">Instant KOT Fire</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-emerald-200/60 shadow-2xs">
                  <CreditCard size={18} className="text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">{isSaudi ? 'Tableside mada & Pay' : 'Tableside UPI & Card'}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-emerald-200/60 shadow-2xs">
                  <Bike size={18} className="text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">4-Digit PIN Rider Screen</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-emerald-200/60 shadow-2xs">
                  <CheckCircle2 size={18} className="text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">Start &amp; Mark Delivered</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-emerald-200/60 shadow-2xs">
                  <Wallet size={18} className="text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">{isSaudi ? 'COD Cash Check (SAR)' : 'COD Cash Reconciliation'}</span>
                </div>
              </div>

            </div>

            {/* Right Graphic Mockup */}
            <div data-aos="fade-left" data-aos-delay="150" data-aos-duration="700" className="lg:col-span-5 flex justify-center">
              <PosPhoneScreen isSaudi={isSaudi} />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
