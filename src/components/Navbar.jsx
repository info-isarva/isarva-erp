'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  UtensilsCrossed,
  BarChart3,
  Users2,
  Handshake,
  Factory,
  Headset,
  Landmark,
  Store,
  ArrowRight,
  Check
} from 'lucide-react';
import FlagIcon from './FlagIcon';
import { regionalHref } from '../lib/routes';

const SITE_SEARCH_PAGES = [
  { label: 'Home', href: '/', keywords: 'home erp platform' },
  { label: 'About Us', href: '/about', keywords: 'about company isarva' },
  { label: 'All Solutions', href: '/solutions', keywords: 'solutions overview' },
  { label: 'Billing Software', href: '/billsoft', keywords: 'billsoft accounting billing gst invoice' },
  { label: 'Restaurant POS', href: '/restaurant-pos', keywords: 'pos restaurant food cafe india gst' },
  { label: 'Saudi Restaurant POS', href: '/sa/restaurant-pos', keywords: 'pos restaurant saudi arabia zatca arabic ksa' },
  { label: 'Saudi Billing Software', href: '/sa/billsoft', keywords: 'billing accounting saudi arabia zatca vat fatoora ksa' },
  { label: 'Saudi HRMS & Payroll', href: '/sa/hrms', keywords: 'hrms payroll saudi arabia wps gosi iqama ksa' },
  { label: 'Saudi CRM', href: '/sa/crm', keywords: 'crm sales saudi arabia whatsapp ksa' },
  { label: 'HRMS & Payroll', href: '/hrms', keywords: 'hrms payroll hr attendance' },
  { label: 'CRM & Sales', href: '/crm', keywords: 'crm sales pipeline leads' },
  { label: 'Restaurant Vertical', href: '/verticals/restaurant', keywords: 'industries vertical restaurant cafe kitchen' },
  { label: 'Manufacturing Vertical', href: '/verticals/manufacturing', keywords: 'industries vertical manufacturing factory production' },
  { label: 'BPO & ITES Vertical', href: '/verticals/bpo-ites', keywords: 'industries vertical bpo ites call centre outsourcing' },
  { label: 'Banking & Financial Services', href: '/verticals/banking-financial-services', keywords: 'industries vertical banking financial services finance' },
  { label: 'ERP Features', href: '/erp-features', keywords: 'features modules' },
  { label: 'Why Choose Us', href: '/why-choose-us', keywords: 'why choose benefits' },
  { label: 'Contact Us', href: '/contact', keywords: 'contact support demo' },
  { label: 'Blog & Guides', href: '/blog', keywords: 'blog guides articles' },
  { label: 'GST E-Invoicing Guide', href: '/blog/gst-e-invoicing-guide', keywords: 'gst e-invoice einvoice irn guide india' },
  { label: 'ZATCA Phase 2 Guide', href: '/blog/zatca-phase-2-guide', keywords: 'zatca phase 2 wave 25 fatoora guide saudi' },
  { label: 'Compare ISARVA', href: '/compare', keywords: 'compare versus vs petpooja foodics tally zoho books alternative' },
  { label: 'Privacy Policy', href: '/privacy-policy', keywords: 'privacy policy' },
  { label: 'Terms of Service', href: '/terms', keywords: 'terms of service conditions legal' }
];

const VERTICALS = [
  {
    label: 'Restaurant',
    text: 'Tables, kitchen & billing',
    href: '/verticals/restaurant',
    icon: Store,
    tone: 'bg-rose-100 text-rose-600',
    hover: 'hover:bg-rose-50',
    current: 'border-rose-500 text-rose-700 bg-rose-50/50',
  },
  {
    label: 'Manufacturing',
    text: 'Materials, production & stock',
    href: '/verticals/manufacturing',
    icon: Factory,
    tone: 'bg-blue-100 text-blue-600',
    hover: 'hover:bg-blue-50',
    current: 'border-blue-500 text-blue-700 bg-blue-50/50',
  },
  {
    label: 'BPO & ITES',
    text: 'Shifts, attendance & payroll',
    href: '/verticals/bpo-ites',
    icon: Headset,
    tone: 'bg-purple-100 text-purple-600',
    hover: 'hover:bg-purple-50',
    current: 'border-purple-500 text-purple-700 bg-purple-50/50',
  },
  {
    label: 'Banking & Finance',
    text: 'Digital banking & modernization',
    href: '/verticals/banking-financial-services',
    icon: Landmark,
    tone: 'bg-teal-100 text-teal-700',
    hover: 'hover:bg-teal-50',
    current: 'border-teal-500 text-teal-700 bg-teal-50/50',
  },
];

export default function Navbar({ content, onOpenModal, selectedCountry: selectedCountryProp, onSelectCountry }) {
  const router = useRouter();
  const pathname = usePathname() || '/';

  const isAboutActive = pathname === '/about';
  const isSolutionsActive =
    pathname === '/solutions' ||
    ['/restaurant-pos', '/billsoft', '/hrms', '/crm'].includes(pathname.replace(/^\/sa/, ''));
  const isVerticalsActive = pathname.startsWith('/verticals/');
  const isFeaturesActive = pathname === '/erp-features';
  const isWhyChooseActive = pathname === '/why-choose-us';
  const isContactActive = pathname === '/contact';

  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const selectedCountry = selectedCountryProp || content?.countries?.[0] || { code: 'IN', name: 'India' };
  const country = pathname === '/sa' || pathname.startsWith('/sa/') ? 'SA' : selectedCountry?.code;
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isVerticalsOpen, setIsVerticalsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    setMounted(true);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    if (normalizedQuery) {
      setActiveIndex(0);
    } else {
      setActiveIndex(-1);
    }
  }, [normalizedQuery, isSearchOpen]);

  const solutionsRef = useRef(null);
  const verticalsRef = useRef(null);
  const countryRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  const searchResults = normalizedQuery
    ? SITE_SEARCH_PAGES.filter((page) => {
      const haystack = `${page.label} ${page.keywords}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    : SITE_SEARCH_PAGES;

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const goToSearchResult = (href) => {
    closeSearch();
    setIsMobileMenuOpen(false);
    router.push(href);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (solutionsRef.current && !solutionsRef.current.contains(event.target)) {
        setIsSolutionsOpen(false);
      }
      if (verticalsRef.current && !verticalsRef.current.contains(event.target)) {
        setIsVerticalsOpen(false);
      }
      if (countryRef.current && !countryRef.current.contains(event.target)) {
        setIsCountryOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Lock body scroll, focus input, and handle Escape on search popup
  useEffect(() => {
    if (!isSearchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeSearch();
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen]);

  // Auto-close mobile menu if window resizes to desktop
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="site-container">
        <div className="flex items-center justify-between h-20">

          {/* Brand Logo */}
          <Link href="/" className="flex items-center group shrink-0">
            <Image
              unoptimized
              decoding="sync"
              src="/images/isarva-new-logo.png"
              alt="ISARVA ERP home"
              width={150}
              height={66}
              loading="eager"
              className="h-10 sm:h-12 lg:h-11 xl:h-14 w-auto object-contain group-hover:scale-105 transition-transform"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2.5 xl:gap-5 2xl:gap-7 text-xs xl:text-sm font-semibold whitespace-nowrap shrink-0">
            <Link
              href="/about"
              className={`transition-colors py-2 ${
                isAboutActive ? 'text-[#007a55] font-bold' : 'text-slate-600 hover:text-[#007a55]'
              }`}
            >
              About Us
            </Link>

            {/* Solutions Mega Dropdown Trigger */}
            <div className="relative" ref={solutionsRef} onMouseLeave={() => setIsSolutionsOpen(false)}>
              <button
                onMouseEnter={() => setIsSolutionsOpen(true)}
                onClick={() => setIsSolutionsOpen((prev) => !prev)}
                className={`flex items-center gap-1 transition-colors py-2 ${
                  isSolutionsActive ? 'text-[#007a55] font-bold' : 'text-slate-600 hover:text-[#007a55]'
                }`}
              >
                <span>Our Solutions</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${isSolutionsOpen ? 'rotate-180 text-brand-500' : ''}`} />
              </button>

              {/* Solutions Dropdown Menu */}
              {isSolutionsOpen && (
                <div
                  className="absolute top-full -left-4 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-2.5 z-50 animate-fadeIn space-y-1"
                  onMouseEnter={() => setIsSolutionsOpen(true)}
                >
                  <Link
                    href={regionalHref('/restaurant-pos', country)}
                    onClick={() => setIsSolutionsOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-emerald-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                      <UtensilsCrossed size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">Restaurant POS Software</div>
                      <div className="text-xs text-slate-500">Order, KOT &amp; table billing</div>
                    </div>
                  </Link>

                  <Link
                    href={regionalHref('/billsoft', country)}
                    onClick={() => setIsSolutionsOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <BarChart3 size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700">Billing Software</div>
                      <div className="text-xs text-slate-500">GST, billing &amp; ledger</div>
                    </div>
                  </Link>

                  <Link
                    href={regionalHref('/hrms', country)}
                    onClick={() => setIsSolutionsOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                      <Users2 size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-purple-700">HRMS &amp; Payroll Software</div>
                      <div className="text-xs text-slate-500">Staff, biometric &amp; payroll</div>
                    </div>
                  </Link>

                  <Link
                    href={regionalHref('/crm', country)}
                    onClick={() => setIsSolutionsOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-orange-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Handshake size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-orange-700">CRM &amp; Sales Management</div>
                      <div className="text-xs text-slate-500">Leads &amp; visual pipeline</div>
                    </div>
                  </Link>

                  <div className="pt-2 border-t border-slate-100 mt-1">
                    <Link
                      href="/solutions"
                      onClick={() => setIsSolutionsOpen(false)}
                      className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/70 hover:bg-emerald-100/70 text-[#007a55] font-semibold text-xs transition-colors"
                    >
                      <span>Explore All Solutions</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Verticals Dropdown: always in the page (only hidden), so search engines can follow the links */}
            <div
              className="relative"
              ref={verticalsRef}
              onMouseLeave={() => setIsVerticalsOpen(false)}
              onKeyDown={(event) => event.key === 'Escape' && setIsVerticalsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={isVerticalsOpen}
                aria-controls="verticals-menu"
                onMouseEnter={() => setIsVerticalsOpen(true)}
                onClick={() => setIsVerticalsOpen((prev) => !prev)}
                className={`flex items-center gap-1 transition-colors py-2 ${
                  isVerticalsActive ? 'text-brand-500 font-bold' : 'text-slate-600 hover:text-brand-500'
                }`}
              >
                <span>Verticals</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${isVerticalsOpen ? 'rotate-180 text-brand-500' : ''}`} />
              </button>
              <div
                id="verticals-menu"
                className={`card-shadow-emerald absolute top-full -left-4 w-72 bg-white rounded-2xl border border-slate-100 p-2.5 z-50 animate-fadeIn space-y-1 ${isVerticalsOpen ? '' : 'hidden'}`}
              >
                {VERTICALS.map(({ label, text, href, icon: Icon, tone, hover }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsVerticalsOpen(false)}
                    className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${hover}`}
                  >
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tone}`}>
                      <Icon size={16} />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-slate-900">{label}</span>
                      <span className="block text-xs text-slate-500">{text}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/erp-features"
              className={`transition-colors py-2 ${
                isFeaturesActive ? 'text-[#007a55] font-bold' : 'text-slate-600 hover:text-[#007a55]'
              }`}
            >
              Features
            </Link>
            <Link
              href="/why-choose-us"
              className={`transition-colors py-2 ${
                isWhyChooseActive ? 'text-[#007a55] font-bold' : 'text-slate-600 hover:text-[#007a55]'
              }`}
            >
              Why Choose Us
            </Link>
            <Link
              href="/contact"
              className={`transition-colors py-2 ${
                isContactActive ? 'text-[#007a55] font-bold' : 'text-slate-600 hover:text-[#007a55]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right Action Bar */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3.5 shrink-0">

            {/* Country & Language Selector Dropdown */}
            <div className="relative shrink-0" ref={countryRef}>
              <button
                onClick={() => setIsCountryOpen(!isCountryOpen)}
                aria-label={`Region: ${selectedCountry.name}`}
                className="flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 bg-slate-50/90 hover:bg-slate-100 transition-colors shadow-2xs whitespace-nowrap"
              >
                <FlagIcon code={selectedCountry.code} className="w-4 h-3 xl:w-5 xl:h-3.5 shrink-0" />
                <span className="hidden xl:inline">{selectedCountry.name}</span>
                <ChevronDown size={12} className={`text-slate-400 transition-transform duration-200 ${isCountryOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCountryOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-fadeIn">
                  <div className="px-3.5 pb-2 mb-1 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Select Region & Language
                  </div>
                  {content?.countries?.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        onSelectCountry?.(country);
                        setIsCountryOpen(false);
                      }}

                      className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors text-left group ${selectedCountry.code === country.code ? 'bg-emerald-50/60 text-[#007a55]' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <FlagIcon code={country.code} className="w-6 h-4" />
                        <div>
                          <div className="font-semibold text-slate-900 text-xs group-hover:text-[#007a55] transition-colors">
                            {country.name}
                          </div>
                          {country.lang && (
                            <div className="text-xs text-slate-500 font-normal">{country.lang}</div>
                          )}
                        </div>
                      </div>
                      {selectedCountry.code === country.code && (
                        <Check size={16} className="text-[#007a55] font-bold" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Trigger Button (Static 36px circular button) */}
            <button
              type="button"
              onClick={() => {
                setIsCountryOpen(false);
                setIsSolutionsOpen(false);
                setIsVerticalsOpen(false);
                setIsSearchOpen(true);
              }}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50/90 text-slate-600 hover:text-[#007a55] hover:border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              title="Search pages (Ctrl+K)"
              aria-label="Open search popup"
            >
              <Search size={16} className="w-4 h-4" />
            </button>

            {/* Primary Action Button */}
            <button
              type="button"
              onClick={() => onOpenModal('demo')}
              className="btn-brand-primary text-xs xl:text-sm px-3.5 xl:px-5 py-2 xl:py-2.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a Free Demo</span>
              <ArrowRight size={15} className="shrink-0" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="h-10 w-10 inline-flex items-center justify-center text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              aria-label="Open search"
            >
              <Search size={20} className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(false);
                setIsMobileMenuOpen((prev) => !prev);
              }}
              className="h-10 w-10 inline-flex items-center justify-center text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X size={22} className="w-5.5 h-5.5" /> : <Menu size={22} className="w-5.5 h-5.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown with Smooth Scrolling */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full z-50 border-t border-slate-100 bg-white px-4 pt-3 pb-8 space-y-3 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain shadow-2xl">
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block py-2 text-base font-semibold transition-colors ${
              isAboutActive ? 'text-[#007a55] font-bold' : 'text-slate-800 hover:text-[#007a55]'
            }`}
          >
            About Us
          </Link>
          <div className="pt-1 pb-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Our Solutions
            </div>
            <Link
              href="/solutions"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 text-sm font-bold pl-2 border-l-2 mb-1 ${
                pathname === '/solutions'
                  ? 'border-[#007a55] text-[#007a55] bg-emerald-50/50'
                  : 'border-slate-300 text-slate-700 hover:text-[#007a55]'
              }`}
            >
              All Solutions Overview &rarr;
            </Link>
            <Link
              href={regionalHref('/restaurant-pos', country)}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 text-sm font-semibold pl-2 border-l-2 mb-1 ${
                pathname === '/restaurant-pos' || pathname === '/sa/restaurant-pos'
                  ? 'border-emerald-500 text-emerald-700 bg-emerald-50/50'
                  : 'border-slate-200 text-slate-700 hover:text-emerald-600'
              }`}
            >
              Restaurant POS Software
            </Link>
            <Link
              href={regionalHref('/billsoft', country)}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 text-sm font-semibold pl-2 border-l-2 mb-1 ${
                pathname === regionalHref('/billsoft', country)
                  ? 'border-blue-500 text-blue-700 bg-blue-50/50'
                  : 'border-slate-200 text-slate-700 hover:text-blue-600'
              }`}
            >
              Billing Software
            </Link>
            <Link
              href={regionalHref('/hrms', country)}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 text-sm font-semibold pl-2 border-l-2 mb-1 ${
                pathname === regionalHref('/hrms', country)
                  ? 'border-purple-500 text-purple-700 bg-purple-50/50'
                  : 'border-slate-200 text-slate-700 hover:text-purple-600'
              }`}
            >
              HRMS &amp; Payroll Software
            </Link>
            <Link
              href={regionalHref('/crm', country)}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 text-sm font-semibold pl-2 border-l-2 ${
                pathname === regionalHref('/crm', country)
                  ? 'border-orange-500 text-orange-700 bg-orange-50/50'
                  : 'border-slate-200 text-slate-700 hover:text-orange-600'
              }`}
            >
              CRM &amp; Sales Management
            </Link>
          </div>

          <div className="pb-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Verticals
            </div>
            {VERTICALS.map(({ label, href, current }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 text-sm font-semibold pl-2 border-l-2 mb-1 last:mb-0 ${
                  pathname === href ? current : 'border-slate-200 text-slate-700 hover:text-brand-500'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <Link
            href="/erp-features"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block py-2 text-base font-semibold transition-colors ${
              isFeaturesActive ? 'text-[#007a55] font-bold' : 'text-slate-800 hover:text-[#007a55]'
            }`}
          >
            Features
          </Link>
          <Link
            href="/why-choose-us"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block py-2 text-base font-semibold transition-colors ${
              isWhyChooseActive ? 'text-[#007a55] font-bold' : 'text-slate-800 hover:text-[#007a55]'
            }`}
          >
            Why Choose Us
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block py-2 text-base font-semibold transition-colors ${
              isContactActive ? 'text-[#007a55] font-bold' : 'text-slate-800 hover:text-[#007a55]'
            }`}
          >
            Contact Us
          </Link>

          {/* Mobile Region Switcher */}
          <div className="pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Select Region
            </div>
            <div className="grid grid-cols-2 gap-2">
              {content?.countries?.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => {
                    onSelectCountry?.(country);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${selectedCountry.code === country.code
                      ? 'border-[#007a55] bg-emerald-50 text-[#007a55]'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                >
                  <FlagIcon code={country.code} className="w-5 h-3.5" />
                  <span>{country.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenModal('demo');
              }}
              className="btn-brand-primary w-full"
            >
              Book a Free Demo
            </button>
          </div>
        </div>
      )}
    </header>

    {/* ========================================================================= */}
    {/* POPUP MODAL SEARCH DIALOG (Portalled directly to document.body)            */}
    {/* ========================================================================= */}
    {isSearchOpen && mounted && typeof document !== 'undefined' && createPortal(
      <div
        className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-md flex items-start justify-center pt-14 sm:pt-20 md:pt-28 px-4 animate-fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeSearch();
        }}
      >
        <div
          ref={searchRef}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col max-h-[82vh]"
        >
          {/* Top Search Input Bar */}
          <div className="flex items-center h-14 sm:h-16 px-4 sm:px-5 border-b border-slate-100 gap-3 bg-white shrink-0">
            <Search size={20} className="text-[#007a55] shrink-0" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  if (searchResults.length > 0) {
                    setActiveIndex((prev) => (prev < 0 ? 0 : (prev + 1) % searchResults.length));
                  }
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  if (searchResults.length > 0) {
                    setActiveIndex((prev) => (prev <= 0 ? searchResults.length - 1 : prev - 1));
                  }
                } else if (e.key === 'Enter') {
                  e.preventDefault();
                  const targetPage =
                    activeIndex >= 0 && searchResults[activeIndex]
                      ? searchResults[activeIndex]
                      : searchResults[0];
                  if (targetPage) {
                    goToSearchResult(targetPage.href);
                  }
                }
              }}
              placeholder="Search pages, solutions, features..."
              className="w-full h-full text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-transparent border-0 outline-none focus:ring-0"
              aria-label="Search site pages"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600 px-2 py-1 rounded bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              aria-label="Close search"
              title="Close (Esc)"
            >
              <X size={18} />
            </button>
          </div>

          {/* Results Section */}
          <div className="flex-1 overflow-y-auto scrollbar-hide py-2">
            <div className="px-5 py-2 text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>{normalizedQuery ? `Search Results (${searchResults.length})` : 'Popular Pages'}</span>
              <span className="text-[11px] font-normal text-slate-400 font-mono hidden sm:inline">Use ↑↓ and Enter</span>
            </div>

            {searchResults.length === 0 ? (
              <div className="px-5 py-10 text-center text-sm text-slate-500">
                No pages found matching &ldquo;<span className="font-semibold text-slate-800">{searchQuery}</span>&rdquo;
              </div>
            ) : (
              <ul className="divide-y divide-slate-50">
                {searchResults.map((page, index) => (
                  <li key={page.href}>
                    <button
                      type="button"
                      onClick={() => goToSearchResult(page.href)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className={`w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left text-sm transition-colors cursor-pointer group ${
                        activeIndex === index
                          ? 'bg-emerald-50 text-[#007a55]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span
                          className={`w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 transition-opacity ${
                            activeIndex === index ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                        <span
                          className={`font-semibold truncate transition-colors ${
                            activeIndex === index
                              ? 'text-[#007a55]'
                              : 'text-slate-900 group-hover:text-[#007a55]'
                          }`}
                        >
                          {page.label}
                        </span>
                        {page.href === pathname && (
                          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded-full shrink-0">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 group-hover:text-[#007a55] transition-colors shrink-0">
                        <span className="hidden sm:inline font-mono text-[11px] text-slate-400">{page.href}</span>
                        <ArrowRight
                          size={14}
                          className={`transition-transform ${
                            activeIndex === index ? 'translate-x-1 text-[#007a55]' : 'group-hover:translate-x-1'
                          }`}
                        />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Bottom Helper Bar */}
          <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-2xs font-bold text-slate-600">↑↓</kbd>
                <span className="hidden sm:inline">Navigate</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-2xs font-bold text-slate-600">Enter</kbd>
                <span>Select</span>
              </span>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-[11px]">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-2xs font-bold text-slate-600">Esc</kbd>
              <span>Close</span>
            </span>
          </div>
        </div>
      </div>,
      document.body
    )}
  </>
);
}
