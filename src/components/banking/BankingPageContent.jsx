'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../Navbar';
import Footer from '../Footer';
import LeadModal from '../LeadModal';
import BankingHero from './BankingHero';
import BankingSolutions from './BankingSolutions';
import BankingServices from './BankingServices';
import { getDefaultContentForCountry } from '../../lib/content';

const PRODUCT = 'Banking & Financial Services';

export default function BankingPageContent() {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState('IN');
  const [modal, setModal] = useState({ isOpen: false, type: 'demo', product: PRODUCT });
  const content = getDefaultContentForCountry(countryCode);

  useEffect(() => {
    const stored = localStorage.getItem('isarva_country');
    if (stored === 'IN' || stored === 'SA') setCountryCode(stored);
  }, []);

  const currentCountry = content?.countries?.find((c) => c.code === countryCode) || {
    code: countryCode,
    name: countryCode === 'SA' ? 'Saudi Arabia' : 'India',
  };

  const handleCountryChange = (country) => {
    const code = typeof country === 'string' ? country : country?.code || 'IN';
    if (code !== 'IN' && code !== 'SA') return;
    setCountryCode(code);
    localStorage.setItem('isarva_country', code);
    if (code === 'SA') router.push('/sa');
  };

  const openModal = (type = 'demo', product = PRODUCT) => setModal({ isOpen: true, type, product: product || PRODUCT });
  const shared = {
    content,
    selectedCountry: currentCountry,
    onSelectCountry: handleCountryChange,
    onOpenModal: openModal,
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar {...shared} />
      <main className="flex-1">
        <BankingHero onOpenModal={openModal} />
        <BankingSolutions />
        <BankingServices />
      </main>
      <Footer {...shared} />
      <LeadModal
        isOpen={modal.isOpen}
        onClose={() => setModal((prev) => ({ ...prev, isOpen: false }))}
        modalType={modal.type}
        selectedProduct={modal.product}
        countryCode={countryCode}
      />
    </div>
  );
}
