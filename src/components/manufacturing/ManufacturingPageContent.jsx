'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../Navbar';
import Footer from '../Footer';
import LeadModal from '../LeadModal';
import ManufacturingHero from './ManufacturingHero';
import ManufacturingWorkflow from './ManufacturingWorkflow';
import ManufacturingModules from './ManufacturingModules';
import ManufacturingSubVerticals from './ManufacturingSubVerticals';
import ManufacturingWhyUs from './ManufacturingWhyUs';
import ManufacturingFaq from './ManufacturingFaq';
import { getDefaultContentForCountry } from '../../lib/content';

export default function ManufacturingPageContent() {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState('IN');
  const [content, setContent] = useState(() => getDefaultContentForCountry('IN'));
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'demo',
    selectedProduct: 'Manufacturing ERP',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('isarva_country');
      if (stored === 'IN' || stored === 'SA') {
        setCountryCode(stored);
        setContent(getDefaultContentForCountry(stored));
      }
    }
  }, []);

  const currentCountry = content?.countries?.find((c) => c.code === countryCode) || {
    code: countryCode,
    name: countryCode === 'SA' ? 'Saudi Arabia' : 'India',
  };

  const handleCountryChange = (countryObj) => {
    const code = typeof countryObj === 'string' ? countryObj : countryObj?.code || 'IN';
    if (code === 'IN' || code === 'SA') {
      setCountryCode(code);
      setContent(getDefaultContentForCountry(code));
      if (typeof window !== 'undefined') {
        localStorage.setItem('isarva_country', code);
      }
      if (code === 'SA') router.push('/sa');
    }
  };

  const handleOpenModal = (type = 'demo', productName = 'Manufacturing ERP') => {
    setModalState({
      isOpen: true,
      type,
      selectedProduct: productName || 'Manufacturing ERP',
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={handleOpenModal}
      />

      <main className="flex-1">
        <ManufacturingHero onOpenModal={handleOpenModal} />
        <ManufacturingWorkflow onOpenModal={handleOpenModal} />
        <ManufacturingModules onOpenModal={handleOpenModal} />
        <ManufacturingSubVerticals />
        <ManufacturingWhyUs onOpenModal={handleOpenModal} />
        <ManufacturingFaq onOpenModal={handleOpenModal} />
      </main>

      <Footer
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={handleOpenModal}
      />

      <LeadModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        modalType={modalState.type}
        selectedProduct={modalState.selectedProduct}
        countryCode={countryCode}
      />
    </div>
  );
}
