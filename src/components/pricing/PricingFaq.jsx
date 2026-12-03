'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, CircleCheck, Headset, X } from 'lucide-react';

// Pricing-only FAQ: question-mark illustration + contact strip left, accordion right.
// The shared FaqSection stays untouched for the other pages.
const PERKS = ['Flexible Plans', 'Transparent Pricing', 'Dedicated Support'];
const DOTS = Array.from({ length: 24 });

function QuestionChip({ active }) {
  return (
    <span
      className={`flex items-center justify-center w-9 h-9 rounded-full shrink-0 text-base font-extrabold transition-colors duration-300 ${
        active ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'
      }`}
      aria-hidden="true"
    >
      ?
    </span>
  );
}

function FaqIllustration() {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex flex-col items-center sm:block w-full max-w-lg mt-6" aria-hidden="true">
      {/* 3D question tile (transparent generated art) */}
      <motion.img
        src="/images/pricing-faq-question.webp"
        alt=""
        width={519}
        height={451}
        loading="lazy"
        className="w-4/5 sm:w-3/4 h-auto"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Checklist chip */}
      <motion.div
        className="-mt-6 sm:mt-0 sm:absolute sm:right-0 sm:bottom-12"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <ul className="flex flex-col gap-2 px-4 py-3.5 rounded-2xl bg-white border border-slate-100 card-shadow-faq-emerald text-left">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-2 text-sm font-semibold text-slate-800 whitespace-nowrap">
              <CircleCheck size={18} className="text-white fill-brand-600 shrink-0" />
              {perk}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function PricingFaq({ faqs, onOpenModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs?.items?.length) return null;

  // "Pricing Questions, Answered" → last word on its own line in brand green
  const splitAt = faqs.title.lastIndexOf(' ');
  const titleLead = faqs.title.slice(0, splitAt);
  const titleHighlight = faqs.title.slice(splitAt + 1);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  return (
    <section id="faqs" className="relative section-padding bg-slate-50 overflow-clip scroll-mt-20">
      <script
        type="application/ld+json"
        // Static site content; "<" escaped so the JSON can never close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      {/* Decorative corners: mint blobs + dot grid */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-brand-200/70 to-brand-50/0" />
        <span className="absolute -top-24 -left-56 w-96 h-64 rounded-full bg-brand-100/60 rotate-45" />
        <span className="absolute -bottom-32 -right-24 w-96 h-72 rounded-full bg-gradient-to-tl from-brand-300/70 to-brand-100/0 -rotate-45" />
        <span className="absolute -bottom-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-tl from-brand-600 via-brand-400/80 to-brand-200/0" />
        <span className="hidden lg:grid absolute top-12 right-12 grid-cols-6 gap-4">
          {DOTS.map((_, i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300/70" />
          ))}
        </span>
      </div>

      <div className="relative site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-x-14 lg:gap-y-8 items-start">
        {/* LEFT: intro + illustration (centered below lg) */}
        <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1 flex flex-col items-center text-center lg:items-start lg:text-left lg:col-span-5 min-w-0" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-700 text-xs font-extrabold text-white" aria-hidden="true">
              ?
            </span>
            <span className="section-eyebrow">Pricing FAQ</span>
          </span>
          <h2 className="mt-4">
            {titleLead}
            <br />
            <span className="text-gradient-brand">{titleHighlight}</span>
          </h2>
          <span className="flex w-24 h-1 mt-5 rounded-full overflow-hidden" aria-hidden="true">
            <span className="w-1/2 bg-brand-700" />
            <span className="w-1/2 bg-gradient-to-r from-brand-300 to-brand-100" />
          </span>
          <p className="mt-5 max-w-md">{faqs.subtitle}</p>

          <FaqIllustration />
        </div>

        {/* Contact strip: below the accordion on phones/tablets, under the illustration (left column) on desktop */}
        <div className="order-3 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 min-w-0 flex justify-center lg:block">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center gap-4 w-full max-w-md lg:max-w-none p-5 rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50 to-white text-center sm:text-left">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-100 text-brand-700 shrink-0">
              <Headset size={22} aria-hidden="true" />
            </span>
            <span className="sm:flex-1 sm:min-w-48">
              <span className="block text-base font-bold text-slate-900">Still have questions?</span>
              <span className="block mt-0.5 text-sm text-slate-500">Our team will walk you through the right plan.</span>
            </span>
            <button type="button" className="btn-brand-primary shrink-0" onClick={() => onOpenModal('demo', '')}>
              Talk to us
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* RIGHT: accordion (always left-aligned) */}
        <ul className="order-2 lg:order-none flex flex-col gap-4 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 min-w-0 text-left" data-aos="fade-up" data-aos-delay="100">
          {faqs.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li
                key={item.q}
                className={`rounded-2xl border bg-white shadow-sm hover:shadow transition-all duration-300 ${
                  isOpen ? 'border-brand-100' : 'border-slate-100 hover:border-brand-200'
                }`}
              >
                <button
                  type="button"
                  id={`pricing-faq-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`pricing-faq-answer-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex items-center gap-4 w-full min-h-16 px-4 sm:px-5 py-4 rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <QuestionChip active={isOpen} />
                  <span className="flex-1 min-w-0 text-base sm:text-lg font-bold text-slate-900">{item.q}</span>
                  {isOpen ? (
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-600 text-white shrink-0" aria-hidden="true">
                      <X size={16} strokeWidth={2.5} />
                    </span>
                  ) : (
                    <ChevronDown size={20} strokeWidth={2.5} className="mx-1.5 text-brand-600 shrink-0" aria-hidden="true" />
                  )}
                </button>
                <div
                  id={`pricing-faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`pricing-faq-btn-${i}`}
                  className={`faq-accordion ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="faq-accordion-inner">
                    <div className="mx-3 mb-3 px-5 py-4 rounded-xl bg-brand-50">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
