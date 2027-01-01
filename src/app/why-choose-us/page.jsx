import React from 'react';
import WhyChooseUsContent from '../../components/why-choose-us/WhyChooseUsContent';
import { getSiteDetails } from '../../lib/content-store';
import { lastModifiedFor } from '../../lib/routes';
import { ORGANIZATION, jsonLdHtml } from '../../lib/structured-data';

// Details saved in /admin show here within about a minute.
export const revalidate = 60;

export const metadata = {
  title: 'Why Choose ISARVA ERP – GST & ZATCA Ready Cloud ERP',
  description:
    'Why ISARVA ERP: native GST & ZATCA Phase 2, zero per-user fees, 99.98% uptime, live in 2–4 weeks.',
  keywords:
    'Why Choose ISARVA ERP, Cloud ERP Comparison, Best ERP India, Best ERP Saudi Arabia, ZATCA Phase 2 ERP, GST Compliant ERP, Enterprise Resource Planning, Business Management Software, Retail POS & ERP',
  alternates: {
    canonical: 'https://www.isarvaerp.com/why-choose-us',
  },
  openGraph: {
    title: 'Why Choose ISARVA ERP – High-Performance Unified Cloud Business Core',
    description:
      'Engineered for modern enterprises that refuse to settle. Compare ISARVA with legacy ERPs and discover native statutory compliance, transparent ROI, and zero seat penalties.',
    url: 'https://www.isarvaerp.com/why-choose-us',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og/why-choose-us-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/why-choose-us-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Why Choose ISARVA ERP Architecture & Solutions Hub',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Why Choose ISARVA ERP – Unified Business Intelligence',
    description:
      'Native India GST & Saudi ZATCA compliance, transparent pricing with no per-user penalty, and 2-4 weeks rapid deployment.',
    images: ['/images/og/why-choose-us-og.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.isarvaerp.com/why-choose-us#webpage',
      url: 'https://www.isarvaerp.com/why-choose-us',
      name: 'Why Choose ISARVA ERP – High-Performance Cloud Business Software',
      description:
        'Detailed comparison and core architectural pillars explaining why enterprises trust ISARVA ERP for multi-branch retail, manufacturing, logistics, and healthcare.',
      dateModified: lastModifiedFor('/why-choose-us'),
      publisher: { '@id': ORGANIZATION['@id'] },
      isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://www.isarvaerp.com/#website',
        name: 'ISARVA ERP',
        url: 'https://www.isarvaerp.com',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.isarvaerp.com/why-choose-us#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.isarvaerp.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Why Choose Us',
          item: 'https://www.isarvaerp.com/why-choose-us',
        },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Top Reasons to Choose ISARVA ERP',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Native Dual-Region Statutory Compliance',
          description: 'Automated India GST e-way bills & IRN, plus 100% Phase 2 ZATCA cryptographic clearance for Saudi Arabia.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Zero Per-User Headcount Penalty',
          description: 'Transparent pricing that lets businesses scale counter staff, store clerks, and accountants without bill spikes.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '2 to 4-Week Rapid Deployment',
          description: 'Turnkey data migration and white-glove setup that gets operations live 4x faster than legacy monoliths.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Unified Real-Time Architecture',
          description: 'Shared data core keeping POS, inventory, multi-branch ledgers, and HRMS synchronized in milliseconds.',
        },
      ],
    },
    ORGANIZATION,
  ],
};

export default async function WhyChooseUsPage() {
  const siteDetails = await getSiteDetails();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <WhyChooseUsContent siteDetails={siteDetails} />
    </>
  );
}
