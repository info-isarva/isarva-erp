'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import LeadModal from '../LeadModal';
import { getDefaultContentForCountry } from '../../lib/content';
import { REGIONAL_PAIRS } from '../../lib/routes';

const DemoContext = createContext(() => {});

// Navbar, footer and enquiry form around server-rendered pages (guides, comparisons, terms, Saudi pages).
// Pass `country` on a page written for one country; leave it out to follow the visitor's saved choice.
export default function SiteShell({ country, product = '', children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [countryCode, setCountryCode] = useState(country || 'IN');
  const [modal, setModal] = useState({ isOpen: false, type: 'demo', product });

  useEffect(() => {
    if (country) {
      localStorage.setItem('isarva_country', country);
      return;
    }
    const stored = localStorage.getItem('isarva_country');
    if (stored === 'IN' || stored === 'SA') setCountryCode(stored);
  }, [country]);

  const content = getDefaultContentForCountry(countryCode);
  const selectedCountry = content.countries.find((c) => c.code === countryCode);
  const openModal = (type = 'demo', name) => setModal({ isOpen: true, type, product: name || product });

  const changeCountry = ({ code }) => {
    localStorage.setItem('isarva_country', code);
    const pair = REGIONAL_PAIRS.find((paths) => paths.includes(pathname));
    if (pair) router.push(code === 'SA' ? pair[1] : pair[0]);
    else setCountryCode(code);
  };

  const shared = { content, selectedCountry, onSelectCountry: changeCountry, onOpenModal: openModal };

  return (
    <DemoContext.Provider value={openModal}>
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar {...shared} />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer {...shared} />
        <LeadModal
          isOpen={modal.isOpen}
          onClose={() => setModal((current) => ({ ...current, isOpen: false }))}
          modalType={modal.type}
          selectedProduct={modal.product}
          countryCode={countryCode}
        />
      </div>
    </DemoContext.Provider>
  );
}

export function DemoButton({ children = 'Book a free demo', className = 'btn-brand-primary' }) {
  const openModal = useContext(DemoContext);
  return (
    <button type="button" onClick={() => openModal('demo')} className={className}>
      <span>{children}</span>
      <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
    </button>
  );
}
