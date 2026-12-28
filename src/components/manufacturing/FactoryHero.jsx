import React from 'react';
import { ArrowRight } from 'lucide-react';
import AssemblyLine from './AssemblyLine';

export default function FactoryHero({ country = 'IN', onOpenModal }) {
  return (
    <section id="overview" className="overflow-hidden bg-sky-50 pt-10 lg:pt-14">
      <div className="site-container">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="section-eyebrow mb-4">Manufacturing ERP</span>
          <h1 className="mb-4">Manufacturing Control from Raw Material to Dispatch</h1>
          <p className="mb-6 max-w-2xl">
            Plan production, track materials and see real costs, all in one place. Connected to Isarva Billing Software, ready for{' '}
            {country === 'SA' ? 'ZATCA' : 'GST'}.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
            <button type="button" onClick={() => onOpenModal('demo', 'Manufacturing ERP')} className="btn-brand-primary w-full sm:w-auto">
              <span>Book a Manufacturing Demo</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
            <a href="#stock" className="btn-brand-outline w-full sm:w-auto">
              <span>See How It Works</span>
            </a>
          </div>
        </div>
      </div>
      <AssemblyLine />
    </section>
  );
}
