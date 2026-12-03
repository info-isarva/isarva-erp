'use client';

import React, { useState, useEffect } from 'react';
import 'aos/dist/aos.css';
import Navbar from '../Navbar';
import Footer from '../Footer';
import LeadModal from '../LeadModal';
import PricingFaq from './PricingFaq';
import PricingHero from './PricingHero';
import PricingPlans from './PricingPlans';
import PricingComparison from './PricingComparison';
import PricingIncluded from './PricingIncluded';
import PricingAddons from './PricingAddons';
import { getDefaultContentForCountry } from '../../lib/content';
import { PRICING_PRODUCTS, PRICING_FAQS } from '../../lib/content/pricing';

export default function PricingPageContent({ initialCountry = 'IN' }) {
  const [countryCode, setCountryCode] = useState(initialCountry);
  const [content, setContent] = useState(() => getDefaultContentForCountry(initialCountry));
  const [billing, setBilling] = useState('yearly');
  const [activeProductId, setActiveProductId] = useState(PRICING_PRODUCTS[0].id);
  const [modalState, setModalState] = useState({ isOpen: false, type: 'demo', selectedProduct: '' });

  // Dynamically initialize AOS on client mount (same as other pages)
  useEffect(() => {
    let aosInstance = null;
    import('aos').then((module) => {
      aosInstance = module.default || module;
      aosInstance.init({ duration: 700, easing: 'ease-out-cubic', once: false, offset: 50, delay: 50 });
      setTimeout(() => aosInstance?.refresh(), 150);
    });
  }, []);

  // Start in the visitor's saved region, if any
  useEffect(() => {
    try {
      const saved = localStorage.getItem('isarva_country');
      if (saved === 'IN' || saved === 'SA') setCountryCode(saved);
    } catch {
      /* storage unavailable: keep default */
    }
  }, []);

  // Load CMS content (navbar/footer details) for the current country
  useEffect(() => {
    let isMounted = true;
    async function loadContent() {
      try {
        const res = await fetch(`/api/content?country=${countryCode}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.content && isMounted) setContent(data.content);
        }
      } catch {
        if (isMounted) setContent(getDefaultContentForCountry(countryCode));
      }
    }
    loadContent();
    return () => {
      isMounted = false;
    };
  }, [countryCode]);

  // Switch region in place: pricing only changes currency and tax note
  const handleCountryChange = (countryObj) => {
    const code = countryObj?.code === 'SA' ? 'SA' : 'IN';
    try {
      localStorage.setItem('isarva_country', code);
    } catch {
      /* ignore */
    }
    setCountryCode(code);
    setContent(getDefaultContentForCountry(code));
  };

  const currentCountry = content?.countries?.find((c) => c.code === countryCode) || {
    code: countryCode,
    name: countryCode === 'SA' ? 'Saudi Arabia' : 'India'
  };

  const handleOpenModal = (type = 'demo', productName = '') => {
    setModalState({ isOpen: true, type, selectedProduct: productName });
  };
  const handleCloseModal = () => setModalState((prev) => ({ ...prev, isOpen: false }));

  const activeProduct = PRICING_PRODUCTS.find((p) => p.id === activeProductId) || PRICING_PRODUCTS[0];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={handleOpenModal}
      />

      {/* isolate keeps the section backgrounds (-z-10) inside main; overflow-clip trims bubbles only at the page's outer edges */}
      <main className="relative isolate overflow-clip">
        <PricingHero
          countryCode={countryCode}
          onOpenModal={handleOpenModal}
          onSelectCountry={handleCountryChange}
        />
        <PricingPlans
          products={PRICING_PRODUCTS}
          countryCode={countryCode}
          billing={billing}
          onBillingChange={setBilling}
          onOpenModal={handleOpenModal}
        />
        <PricingComparison
          products={PRICING_PRODUCTS}
          activeProduct={activeProduct}
          onSelectProduct={setActiveProductId}
          onOpenModal={handleOpenModal}
        />
        <PricingIncluded />
        <PricingAddons onOpenModal={handleOpenModal} />
        <PricingFaq faqs={PRICING_FAQS} onOpenModal={handleOpenModal} />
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
