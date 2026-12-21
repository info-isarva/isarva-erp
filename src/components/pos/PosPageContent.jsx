'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../Navbar';
import PosHero from './PosHero';
import PosCapabilities from './PosCapabilities';
import PosModules from './PosModules';
import PosOutlets from './PosOutlets';
import PosWorkflow from './PosWorkflow';
import PosWhyUs from './PosWhyUs';
import PosMobile from './PosMobile';
import PosFaq from './PosFaq';
import Footer from '../Footer';
import PosWhatsAppWidget from './PosWhatsAppWidget';
import { PosLightboxModal, PosBrochureModal, PosDemoModal } from './PosModals';
import { getDefaultContentForCountry } from '../../lib/content';

export default function PosPageContent({ initialCountry = 'IN' }) {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState(initialCountry);
  const [content, setContent] = useState(() => getDefaultContentForCountry(initialCountry));

  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    src: '',
    alt: '',
  });

  useEffect(() => {
    setCountryCode(initialCountry);
    setContent(getDefaultContentForCountry(initialCountry));
    if (typeof window !== 'undefined') {
      localStorage.setItem('isarva_country', initialCountry);
    }
  }, [initialCountry]);

  const handleCountryChange = (countryObj) => {
    const code = countryObj?.code || 'IN';
    if (typeof window !== 'undefined') {
      localStorage.setItem('isarva_country', code);
    }

    if (code === 'SA') {
      router.push('/sa/restaurant-pos');
    } else {
      router.push('/restaurant-pos');
    }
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
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-800">
      {/* Global Home Page Header (Same Navbar as Home Page) */}
      <Navbar
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={(type, product) => handleOpenDemoModal()}
      />

      <main className="flex-1">
        {/* Hero Section with Home Page Font Style & POS Emerald Accent */}
        <PosHero
          countryCode={countryCode}
          onOpenDemoModal={handleOpenDemoModal}
          onOpenBrochureModal={handleOpenBrochureModal}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* Core Capabilities Section */}
        <PosCapabilities countryCode={countryCode} />

        {/* 8 Deep-Dive Modules Section */}
        <PosModules countryCode={countryCode} onOpenLightbox={handleOpenLightbox} />

        {/* 10 Outlet Formats Showcase */}
        <PosOutlets countryCode={countryCode} />

        {/* 5-Step Service Lifecycle Workflow */}
        <PosWorkflow countryCode={countryCode} />

        {/* Why Choose ISARVA POS Section */}
        <PosWhyUs countryCode={countryCode} />

        {/* Mobile Captain, Waiter & Rider Handheld Section */}
        <PosMobile countryCode={countryCode} onOpenLightbox={handleOpenLightbox} />

        {/* Frequently Asked Questions Accordion */}
        <PosFaq countryCode={countryCode} onOpenDemoModal={handleOpenDemoModal} />
      </main>

      {/* Global Home Page Footer */}
      <Footer
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={(type, product) => handleOpenDemoModal()}
      />

      {/* Floating WhatsApp Live Chat Widget */}
      <PosWhatsAppWidget />

      {/* Modals */}
      <PosDemoModal
        isOpen={isDemoModalOpen}
        onClose={handleCloseDemoModal}
      />

      <PosBrochureModal
        isOpen={isBrochureModalOpen}
        onClose={handleCloseBrochureModal}
      />

      <PosLightboxModal
        isOpen={lightboxState.isOpen}
        onClose={handleCloseLightbox}
        imageSrc={lightboxState.src}
        imageAlt={lightboxState.alt}
      />
    </div>
  );
}
