import MainPageContent from '../../components/MainPageContent';
import { getContent } from '../../lib/content-store';
import { homeGraph, jsonLdHtml } from '../../lib/structured-data';

// Text saved in /admin shows here within about a minute.
export const revalidate = 60;

export const metadata = {
  title: 'ISARVA ERP Saudi Arabia | Certified ZATCA Phase 2 Cloud ERP',
  description: 'Certified bilingual cloud ERP for Saudi Arabia: Restaurant POS, BillSoft accounting, HRMS (GOSI/WPS) and CRM with ZATCA Phase 2 e-invoicing. Book a demo.',
  keywords: 'ISARVA ERP Saudi Arabia, ZATCA e-Invoicing, Fatoora Phase 2, Saudi Restaurant POS, BillSoft KSA, HRMS GOSI, Riyadh Business Software',
  alternates: {
    // India (/) and Saudi (/sa) versions of the home page, so Google serves the right one per country
    languages: {
      'en-IN': 'https://www.isarvaerp.com/',
      'en-SA': 'https://www.isarvaerp.com/sa',
      'x-default': 'https://www.isarvaerp.com/'
    },
    canonical: 'https://www.isarvaerp.com/sa',
  },
  openGraph: {
    title: 'ISARVA ERP Saudi Arabia | Certified ZATCA Phase 2 Cloud ERP',
    description: 'Certified bilingual cloud ERP for Saudi Arabia: Restaurant POS, BillSoft accounting, HRMS (GOSI/WPS) and CRM with ZATCA Phase 2 e-invoicing. Book a demo.',
    url: 'https://www.isarvaerp.com/sa',
    siteName: 'ISARVA ERP Saudi Arabia',
    locale: 'ar_SA',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP Saudi Arabia — Certified ZATCA Phase 2 Cloud ERP',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA ERP Saudi Arabia | Certified ZATCA Phase 2 Cloud ERP',
    description: 'Certified bilingual cloud ERP for Saudi Arabia: Restaurant POS, BillSoft accounting, HRMS (GOSI/WPS) and CRM with ZATCA Phase 2 e-invoicing. Book a demo.',
    images: ['/isarva-og.jpg'],
  },
};

export default async function SaudiPage() {
  const content = await getContent('SA');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeGraph())} />
      <MainPageContent countryCode="SA" content={content} />
    </>
  );
}
