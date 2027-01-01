'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Facebook, Linkedin, Youtube, Instagram } from 'lucide-react';
import PreFooterCta from './PreFooterCta';
import { formatDate, lastModifiedFor } from '../lib/routes';

export default function Footer({
  content,
  selectedCountry: selectedCountryProp,
  onSelectCountry,
  onOpenModal
}) {
  const countries = content?.countries || [
    { code: 'IN', name: 'India', currency: 'INR (₹)', phoneCode: '+91', lang: 'English' },
    { code: 'SA', name: 'Saudi Arabia', currency: 'SAR (ر.س)', phoneCode: '+966', lang: 'العربية / English' }
  ];

  const selectedCountry = selectedCountryProp || countries[0];

  const metaPhone = content?.meta?.phone || '+91 9902863697';
  const metaEmail = content?.meta?.email || 'marketing@isarvait.com';
  const isSaudi = selectedCountry?.code === 'SA';
  const updated = lastModifiedFor(usePathname());

  return (
    <footer id="contact" className="relative overflow-hidden bg-gradient-to-b from-[#f8faf9] via-white to-[#f1f6f3] pt-14 pb-10">
      {/* Subtle Ambient Radial Lighting Accents */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#007a55]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="site-container relative z-10">

        {/* Closing banner: book a demo */}
        <PreFooterCta isSaudi={isSaudi} phone={metaPhone} email={metaEmail} onOpenModal={onOpenModal} />

        {/* 3. MAIN 5-COLUMN EXPANDED NAVIGATION GRID */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-duration="700"
          className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 border-b border-slate-200/80"
        >

          {/* Column 1: Brand Info, Regional Hubs & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">
            <Link href="/" className="inline-block">
              <Image
                unoptimized
                src="/images/isarva-new-logo.png"
                alt="ISARVA ERP home"
                width={150}
                height={66}
                loading="lazy"
                className="h-11 sm:h-12 w-auto object-contain mx-auto lg:mx-0"
              />
            </Link>

            <div>
              <p className="max-w-sm mx-auto lg:mx-0">
                A complete business management platform for growing businesses. Connected workflows across finance, operations, HRMS and CRM.
              </p>
            </div>

            {/* Circular Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/company/isarvait"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-[#007a55] hover:text-white hover:border-[#007a55] flex items-center justify-center transition-all shadow-2xs hover:shadow-xs"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="https://www.youtube.com/@isarvainfotech"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-[#007a55] hover:text-white hover:border-[#007a55] flex items-center justify-center transition-all shadow-2xs hover:shadow-xs"
              >
                <Youtube size={15} />
              </a>
              <a
                href="https://www.instagram.com/isarvait"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-[#007a55] hover:text-white hover:border-[#007a55] flex items-center justify-center transition-all shadow-2xs hover:shadow-xs"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://www.facebook.com/IsarvaInfotech"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-[#007a55] hover:text-white hover:border-[#007a55] flex items-center justify-center transition-all shadow-2xs hover:shadow-xs"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Column 2: ERP Solutions (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-center lg:text-left">
            <h3>
              Solutions
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-500 font-medium">
              <li><Link href="/solutions" className="hover:text-[#007a55] transition-colors">All ERP Solutions</Link></li>
              <li><Link href="/erp-features" className="hover:text-[#007a55] transition-colors">ERP Platform Features</Link></li>
              <li><Link href="/billsoft" className="hover:text-[#007a55] transition-colors">Billing Software</Link></li>
              <li><Link href="/restaurant-pos" className="hover:text-[#007a55] transition-colors">Restaurant POS</Link></li>
              <li><Link href="/sa/restaurant-pos" className="hover:text-[#007a55] transition-colors">Saudi Restaurant POS</Link></li>
              <li><Link href="/sa/billsoft" className="hover:text-[#007a55] transition-colors">Saudi Billing Software</Link></li>
              <li><Link href="/hrms" className="hover:text-[#007a55] transition-colors">HRMS &amp; Payroll</Link></li>
              <li><Link href="/sa/hrms" className="hover:text-[#007a55] transition-colors">Saudi HRMS &amp; Payroll</Link></li>
              <li><Link href="/crm" className="hover:text-[#007a55] transition-colors">CRM &amp; Sales</Link></li>
              <li><Link href="/sa/crm" className="hover:text-[#007a55] transition-colors">Saudi CRM</Link></li>
            </ul>
          </div>

          {/* Column 3: Company & Regions (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-center lg:text-left">
            <h3>
              Company
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-500 font-medium">
              <li><Link href="/" className="hover:text-[#007a55] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#007a55] transition-colors">About Us</Link></li>
              <li><Link href="/why-choose-us" className="hover:text-[#007a55] transition-colors">Why Choose Us</Link></li>
              <li><Link href="/sa" className="hover:text-[#007a55] transition-colors">Saudi Arabia Edition</Link></li>
              <li><Link href="/blog" className="hover:text-[#007a55] transition-colors">Guides &amp; Blog</Link></li>
              <li><Link href="/compare" className="hover:text-[#007a55] transition-colors">Compare ISARVA</Link></li>
              <li><Link href="/pricing" className="hover:text-[#007a55] transition-colors">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-[#007a55] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect & Legal (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-center lg:text-left">
            <h3>
              Connect &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-500 font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal('demo', 'Footer')}
                  className="hover:text-[#007a55] transition-colors cursor-pointer"
                >
                  Book a Free Demo
                </button>
              </li>
              <li>
                <a href={`mailto:${metaEmail}`} className="hover:text-[#007a55] transition-colors break-all">
                  {metaEmail}
                </a>
              </li>
              <li>
                <a href={`tel:${metaPhone.replace(/\s+/g, '')}`} className="hover:text-[#007a55] transition-colors">
                  {metaPhone}
                </a>
              </li>
              <li><Link href="/contact" className="hover:text-[#007a55] transition-colors">Support &amp; Inquiries</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#007a55] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#007a55] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* 4. SUB-FOOTER BOTTOM BAR */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          data-aos-duration="600"
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium text-center md:text-left"
        >
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center md:text-left w-full md:w-auto">
            <span>© 2026 ISARVA IT Solutions Pvt. Ltd. All rights reserved.</span>
          </div>
          {updated && (
            <div className="text-slate-400">
              Updated <time dateTime={updated}>{formatDate(updated)}</time>
            </div>
          )}
        </div>

      </div>
    </footer>
  );
}

