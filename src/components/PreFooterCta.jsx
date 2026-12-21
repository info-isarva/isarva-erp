import React from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Handshake, Mail, MonitorPlay, Phone, PhoneCall } from 'lucide-react';

// What a visitor gets after pressing the button. The steps light up one after another (globals.css).
const STEPS = [
  { icon: CalendarCheck, title: 'You book a free demo', text: 'No obligation' },
  { icon: PhoneCall, title: 'Our team replies', text: 'Avg. response < 15 mins' },
  { icon: MonitorPlay, title: 'See it for your industry', text: 'A personalized demo with an expert' },
  { icon: Handshake, title: 'Get your own plan', text: 'Customized pricing and onboarding support' },
];

function DemoSteps({ dark }) {
  return (
    <ol className="text-left">
      {STEPS.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="relative flex items-center gap-4 pb-6 last:pb-0" style={{ '--step': i }}>
          {i < STEPS.length - 1 && (
            <span className={`absolute bottom-0 left-6 top-6 -ml-px w-0.5 ${dark ? 'bg-emerald-700' : 'bg-emerald-200'}`} aria-hidden="true">
              <span className={`demo-step-line absolute inset-0 origin-top ${dark ? 'bg-emerald-300' : 'bg-brand-500'}`} />
            </span>
          )}
          <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full ${dark ? 'bg-emerald-800 text-emerald-200' : 'bg-white text-brand-500'}`}>
            <Icon size={21} aria-hidden="true" />
            <span className={`demo-step-icon absolute inset-0 flex items-center justify-center ${dark ? 'bg-emerald-300 text-emerald-950' : 'bg-brand-500 text-white'}`} aria-hidden="true">
              <Icon size={21} />
            </span>
          </span>
          <span>
            <span className={`block text-lg font-bold leading-snug ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</span>
            <span className={`block text-sm font-medium ${dark ? 'text-emerald-100' : 'text-slate-600'}`}>{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

// Soft mesh aura + translucent frosted-glass arcs behind the CTA content (Option 3).
function CtaBackground({ dark }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Mesh aura glows: left subtle mint, right emerald + pale sky-teal */}
      <div
        className={`absolute -left-20 -bottom-24 h-72 w-72 rounded-full blur-3xl ${
          dark ? 'bg-emerald-500/15' : 'bg-emerald-100/80'
        }`}
      />
      <div
        className={`absolute -top-20 right-1/4 h-80 w-80 rounded-full blur-3xl ${
          dark ? 'bg-teal-400/15' : 'bg-emerald-200/65'
        }`}
      />
      <div
        className={`absolute -bottom-24 -right-16 h-96 w-96 rounded-full blur-3xl ${
          dark ? 'bg-sky-400/10' : 'bg-sky-200/60'
        }`}
      />

      {/* Translucent frosted-glass diagonal planes on the right */}
      <div
        className={`absolute -right-12 -top-16 hidden h-80 w-80 rotate-12 rounded-3xl border backdrop-blur-sm sm:block ${
          dark ? 'border-emerald-300/15 bg-emerald-400/5' : 'border-white/80 bg-white/40'
        }`}
      />
      <div
        className={`absolute -bottom-20 right-16 hidden h-72 w-96 -rotate-12 rounded-3xl border backdrop-blur-sm lg:block ${
          dark ? 'border-emerald-200/10 bg-white/5' : 'border-white/70 bg-white/35'
        }`}
      />

      {/* Sweeping translucent glass ribbon arcs */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={dark ? 'ctaGlassArcDark' : 'ctaGlassArcLight'} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={dark ? '#34d399' : '#ffffff'} stopOpacity={dark ? '0.08' : '0.65'} />
            <stop offset="100%" stopColor={dark ? '#38bdf8' : '#a7f3d0'} stopOpacity={dark ? '0.02' : '0.2'} />
          </linearGradient>
        </defs>
        <path
          d="M 520 420 C 660 270, 860 150, 1200 40 L 1200 200 C 920 270, 760 350, 680 420 Z"
          fill={`url(#${dark ? 'ctaGlassArcDark' : 'ctaGlassArcLight'})`}
        />
        <path
          d="M 680 420 C 800 280, 980 180, 1200 120"
          fill="none"
          stroke={dark ? '#6ee7b7' : '#ffffff'}
          strokeOpacity={dark ? '0.16' : '0.75'}
          strokeWidth="1.5"
        />
        <path
          d="M 580 420 C 720 250, 920 120, 1200 10"
          fill="none"
          stroke={dark ? '#6ee7b7' : '#ffffff'}
          strokeOpacity={dark ? '0.1' : '0.5'}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

// Closing banner above the footer. Saudi Arabia gets the dark version and ZATCA wording.
export default function PreFooterCta({ isSaudi, phone, email, onOpenModal }) {
  const contact = `inline-flex items-center gap-2 transition-colors ${isSaudi ? 'text-emerald-100 hover:text-white' : 'text-slate-700 hover:text-brand-500'}`;

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="700"
      className={`relative mb-14 grid items-center gap-8 overflow-hidden rounded-3xl border px-5 py-8 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-12 ${
        isSaudi
          ? 'pre-footer-cta-dark border-emerald-700/60 bg-gradient-to-br from-brand-800 via-brand-900 to-emerald-950 card-shadow-dark-emerald'
          : 'border-emerald-200/80 bg-gradient-to-br from-white via-emerald-50/80 to-sky-50/90 card-shadow-emerald'
      }`}
    >
      <CtaBackground dark={isSaudi} />

      <div className="relative z-10 flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
        <span className={`flex flex-wrap items-center justify-center gap-x-2 text-sm font-semibold ${isSaudi ? 'text-emerald-200' : 'text-brand-600'}`}>
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          Sales Team Available
        </span>

        <h2 className="mt-3">
          Ready to bring your business{' '}
          <span className={`whitespace-nowrap ${isSaudi ? 'text-gradient-light' : 'text-gradient-brand'}`}>into sync?</span>
        </h2>
        <p className="mt-3 max-w-2xl">
          Book a free demo and see how ISARVA ERP can work for you. Discover connected operations across billing,{' '}
          {isSaudi ? 'ZATCA' : 'GST'} e-invoicing, inventory, and multi-branch management.
        </p>

        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {isSaudi ? (
            <button
              type="button"
              onClick={() => onOpenModal && onOpenModal('demo')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-300 px-7 py-3 text-base font-bold text-emerald-950 transition-colors hover:bg-emerald-200 sm:w-auto"
            >
              <span>Book a Free Demo</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          ) : (
            <button type="button" onClick={() => onOpenModal && onOpenModal('demo')} className="btn-brand-primary w-full sm:w-auto">
              <span>Book a Free Demo</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          )}
          <Link
            href="/contact"
            className={
              isSaudi
                ? 'inline-flex w-full items-center justify-center rounded-full border border-emerald-200/50 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto'
                : 'btn-brand-secondary w-full sm:w-auto'
            }
          >
            <span>Talk to Our Team</span>
          </Link>
        </div>

        <div className={`mt-6 flex w-full flex-wrap justify-center gap-x-6 gap-y-3 border-t pt-5 text-sm font-semibold lg:justify-start ${isSaudi ? 'border-emerald-700' : 'border-emerald-200'}`}>
          <a href={`tel:${phone.replace(/\s+/g, '')}`} className={contact}>
            <Phone size={16} className="shrink-0" />
            {phone}
          </a>
          <a href={`mailto:${email}`} className={contact}>
            <Mail size={16} className="shrink-0" />
            {email}
          </a>
        </div>
      </div>

      <div className="relative z-10 justify-self-start sm:justify-self-center lg:col-span-5">
        <DemoSteps dark={isSaudi} />
      </div>
    </div>
  );
}
