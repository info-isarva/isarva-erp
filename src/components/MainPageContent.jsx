'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import Navbar from './Navbar';
import HeroV3 from './home-v3/HeroV3';
import ProductsSectionV3 from './home-v3/ProductsSectionV3';

const WhyChooseSection = dynamic(() => import('./WhyChooseSection'));
const ComplianceSection = dynamic(() => import('./compliance/ComplianceSection'));
const IndustriesSection = dynamic(() => import('./IndustriesSection'));
const FaqSection = dynamic(() => import('./FaqSection'));
const Footer = dynamic(() => import('./Footer'));
const LeadModal = dynamic(() => import('./LeadModal'), { ssr: false });

// `content` comes from the server with the page, so saved admin text shows from the first paint.
export default function MainPageContent({ countryCode, content }) {
  const router = useRouter();
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'started',
    selectedProduct: ''
  });

  // Remember the country of this page for the rest of the site
  useEffect(() => {
    localStorage.setItem('isarva_country', countryCode);
  }, [countryCode]);

  const handleCountryChange = (countryObj) => {
    const code = countryObj?.code || 'IN';
    if (typeof window !== 'undefined') {
      localStorage.setItem('isarva_country', code);
    }

    if (code === 'SA') {
      router.push('/sa');
    } else {
      router.push('/');
    }
  };

  const currentCountry = content?.countries?.find((c) => c.code === countryCode) || {
    code: countryCode,
    name: countryCode === 'SA' ? 'Saudi Arabia' : 'India'
  };

  const handleOpenModal = (type = 'started', productName = '') => {
    setModalState({
      isOpen: true,
      type,
      selectedProduct: productName
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Global Header with Live Country Switcher */}
      <Navbar
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={handleOpenModal}
      />

      <main>
        {/* Hero Section */}
        <HeroV3
          hero={content.hero}
          products={content.products}
          onOpenModal={handleOpenModal}
        />

        {/* 4 Products Section */}
        <ProductsSectionV3
          header={content?.productsHeader}
          products={content.products}
          onOpenModal={handleOpenModal}
          country={countryCode}
        />

        {/* Why Choose ERP Section */}
        <WhyChooseSection whyChoose={content.whyChoose} />

        {/* Regional Statutory Compliance (GST for India / ZATCA for Saudi Arabia) */}
        <ComplianceSection
          countryCode={countryCode}
          data={content.gstSection}
        />

        {/* Industries Served Section */}
        <IndustriesSection industries={content.industries} />

        {/* Customer Testimonials Section (Hidden) */}
        {/* <TestimonialsSection testimonials={content.testimonials} /> */}

        {/* Frequently Asked Questions Accordion */}
        <FaqSection faqs={content.faqs} />
      </main>

      {/* Global Footer with Live Country Switcher */}
      <Footer
        content={content}
        selectedCountry={currentCountry}
        onSelectCountry={handleCountryChange}
        onOpenModal={handleOpenModal}
      />

      {/* Interactive Modal for Get Started & Demo */}
      {modalState.isOpen && (
        <LeadModal
          isOpen={modalState.isOpen}
          onClose={handleCloseModal}
          modalType={modalState.type}
          selectedProduct={modalState.selectedProduct}
          countryCode={countryCode}
        />
      )}
    </div>
  );
}
