'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { StartBalloon } from './ErpSectionVisuals';

const trustBadges = [
  'Free Consultation',
  'Personalized Demo',
  'No Obligation',
];

export default function ErpReadyCta({ onOpenModal }) {
  return (
    <section
      id="ready-cta"
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #e8f4ff 0%, #f8fafc 50%, #f0fbf7 100%)',
      }}
    >
      {/* Decorative blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, #bfdbfe 0%, transparent 70%)',
        }}
      />

      <div className="site-container section-padding relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: CTA Content ── */}
          <div data-aos="fade-right" data-aos-duration="700" className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 max-w-xl mx-auto lg:mx-0">
            <span className="section-eyebrow">Experience All Features</span>

            <h2>
              Ready to Get <span style={{ color: '#007a55' }}>Started?</span>
            </h2>

            <p className="max-w-md mx-auto lg:mx-0">
              Join growing businesses that trust Isarva ERP to manage their
              operations, improve efficiency and drive growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 items-center justify-center lg:justify-start">
              <button
                id="erp-cta-request-demo-btn"
                className="btn-brand-primary"
                onClick={() => onOpenModal?.('demo', 'ERP')}
              >
                Request a Demo <ArrowRight size={16} />
              </button>
              <button
                id="erp-cta-contact-btn"
                className="btn-brand-outline"
                onClick={() => onOpenModal?.('contact', 'ERP')}
              >
                Contact Our Team
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-col items-start sm:flex-row sm:items-center sm:flex-wrap justify-center lg:justify-start gap-2.5 sm:gap-4">
              {trustBadges.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={15} className="text-[#007a55] flex-shrink-0" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right: Balloon Picture ── */}
          <div data-aos="fade-up" data-aos-delay="150" data-aos-duration="700">
            <StartBalloon />
          </div>
        </div>
      </div>
    </section>
  );
}
