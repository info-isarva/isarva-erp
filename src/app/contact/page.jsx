import ContactContent from '../../components/contact/ContactContent';
import { lastModifiedFor } from '../../lib/routes';
import { ORGANIZATION } from '../../lib/structured-data';

export const metadata = {
  title: 'Contact ISARVA – Book a Free ERP Demo',
  description: 'Book a free demo for Restaurant POS, BillSoft, HRMS or CRM, or message our team — we reply within 24 hours.',
  keywords: 'Contact ISARVA, ERP Consultation, Restaurant POS Support, BillSoft Accounting Demo, HRMS Software Contact, ISARVA Infotech Mangalore Bangalore Dubai UK, Business Management Software',
  alternates: {
    canonical: 'https://www.isarvaerp.com/contact',
  },
  openGraph: {
    title: 'Contact ISARVA – Book a Free ERP Demo',
    description: "Have a project in mind? Connect with ISARVA Infotech for enterprise ERP, Restaurant POS, Accounting, and HRMS solutions. We respond within 24 hours.",
    url: 'https://www.isarvaerp.com/contact',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact ISARVA Infotech — Get in Touch with Our ERP Experts',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact ISARVA – Book a Free ERP Demo',
    description: "Have a project in mind? Connect with ISARVA Infotech for enterprise ERP, Restaurant POS, Accounting, and HRMS solutions.",
    images: ['/isarva-og.jpg'],
  },
};

const CONTACT_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://www.isarvaerp.com/contact#webpage',
      url: 'https://www.isarvaerp.com/contact',
      name: 'Contact ISARVA – Book a Free ERP Demo',
      description: "Have a project in mind? Send us a message and we'll respond within 24 hours.",
      dateModified: lastModifiedFor('/contact'),
      breadcrumb: {
        '@type': 'BreadcrumbList',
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
            name: 'Contact Us',
            item: 'https://www.isarvaerp.com/contact',
          },
        ],
      },
    },
    {
      ...ORGANIZATION,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-9902863697',
          contactType: 'customer support',
          email: 'marketing@isarvait.com',
          areaServed: ['IN', 'SA'],
          availableLanguage: ['English', 'Hindi', 'Arabic'],
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:30',
            closes: '18:30',
          },
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_JSON_LD) }}
      />
      <ContactContent />
    </>
  );
}
