'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../Navbar';
import { MotionConfig } from 'framer-motion';
import BillingHero from './billing/BillingHero';
import BillingWhy from './billing/BillingWhy';
import BillingDashboard from './billing/BillingDashboard';
import BillingAssistant from './billing/BillingAssistant';
import BillingSales from './billing/BillingSales';
import BillingPurchase from './billing/BillingPurchase';
import BillingInventory from './billing/BillingInventory';
import BillingAccounting from './billing/BillingAccounting';
import BillingCompliance from './billing/BillingCompliance';
import BillingBranches from './billing/BillingBranches';
import BillingReports from './billing/BillingReports';
import BillingFeatures from './billing/BillingFeatures';
import BillsoftFaq from './BillsoftFaq';
import Footer from '../Footer';
import BillsoftWhatsAppWidget from './BillsoftWhatsAppWidget';
import { BillsoftLightboxModal, BillsoftBrochureModal, BillsoftDemoModal } from './BillsoftModals';
import { getDefaultContentForCountry } from '../../lib/content';

// /billsoft: the redesigned BillSoft page. The earlier page is kept in BillsoftPageContent.
export default function BillsoftV2Content() {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState('IN');
  const [content, setContent] = useState(() => getDefaultContentForCountry('IN'));

  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    src: '',
    alt: '',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('isarva_country');
      if (stored && (stored === 'IN' || stored === 'SA')) {
        setCountryCode(stored);
        setContent(getDefaultContentForCountry(stored));
      }
    }
  }, []);

  const handleCountryChange = (countryObj) => {
    const code = countryObj?.code || 'IN';
    setCountryCode(code);
    setContent(getDefaultContentForCountry(code));
    if (typeof window !== 'undefined') {
      localStorage.setItem('isarva_country', code);
    }
    if (code === 'SA') router.push('/sa/billsoft');
  };

  const currentCountry = content?.countries?.find((c) => c.code === countryCode) || {
    code: countryCode,
    name: countryCode === 'SA' ? 'Saudi Arabia' : 'India',
  };

  const handleOpenDemoModal = () => setIsDemoModalOpen(true);
  const handleCloseDemoModal = () => setIsDemoModalOpen(false);

  const handleOpenBrochureModal = () => setIsBrochureModalOpen(true);
  const handleCloseBrochureModal = () => setIsBrochureModalOpen(false);

  const handleOpenLightbox = (src, alt) => {
    setLightboxState({
      isOpen: true,
      src,
      alt,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState({
      isOpen: false,
      src: '',
      alt: '',
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-800">
      {/* Global Home Page Header (Same Navbar as Home Page) */}
      <Navbar
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={() => handleOpenDemoModal()}
      />

      <MotionConfig reducedMotion="user">
        <main className="flex-1">
          <BillingHero onOpenDemoModal={handleOpenDemoModal} onOpenBrochureModal={handleOpenBrochureModal} />
          <BillingWhy />
          <BillingDashboard onOpenLightbox={handleOpenLightbox} />
          <BillingAssistant onOpenDemoModal={handleOpenDemoModal} />
          <BillingSales onOpenDemoModal={handleOpenDemoModal} />
          <BillingPurchase onOpenDemoModal={handleOpenDemoModal} />
          <BillingInventory onOpenDemoModal={handleOpenDemoModal} />
          <BillingAccounting />
          <BillingCompliance />
          <BillingBranches onOpenDemoModal={handleOpenDemoModal} />
          <BillingReports onOpenDemoModal={handleOpenDemoModal} />
          <BillingFeatures onOpenDemoModal={handleOpenDemoModal} country={countryCode} />
          <BillsoftFaq onOpenDemoModal={handleOpenDemoModal} />
        </main>
      </MotionConfig>

      {/* Global Home Page Footer */}
      <Footer
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={() => handleOpenDemoModal()}
      />

      {/* Floating WhatsApp Live Chat Widget */}
      <BillsoftWhatsAppWidget />

      {/* Modals */}
      <BillsoftDemoModal
        isOpen={isDemoModalOpen}
        onClose={handleCloseDemoModal}
      />

      <BillsoftBrochureModal
        isOpen={isBrochureModalOpen}
        onClose={handleCloseBrochureModal}
      />

      <BillsoftLightboxModal
        isOpen={lightboxState.isOpen}
        onClose={handleCloseLightbox}
        imageSrc={lightboxState.src}
        imageAlt={lightboxState.alt}
      />
    </div>
  );
}
