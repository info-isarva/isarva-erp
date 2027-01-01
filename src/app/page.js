import MainPageContent from '../components/MainPageContent';
import { getContent } from '../lib/content-store';
import { homeGraph, jsonLdHtml } from '../lib/structured-data';

// Text saved in /admin shows here within about a minute.
export const revalidate = 60;

export const metadata = {
  title: 'ISARVA ERP – Business, POS & Accounting Software',
  description: 'Cloud ERP software in India: Restaurant POS, GST billing, inventory, HRMS & CRM in one platform. Free demo.',
  keywords: 'ERP software for businesses in India, Restaurant POS software, GST accounting software, Inventory management software, HRMS and payroll software, CRM software, Multi-branch ERP',
  alternates: {
    // India (/) and Saudi (/sa) versions of the home page, so Google serves the right one per country
    languages: {
      'en-IN': 'https://www.isarvaerp.com',
      'en-SA': 'https://www.isarvaerp.com/sa',
      'x-default': 'https://www.isarvaerp.com'
    },
    canonical: 'https://www.isarvaerp.com',
  },
  openGraph: {
    title: 'ISARVA ERP – Business, POS & Accounting Software',
    description: 'Cloud ERP software in India: Restaurant POS, GST billing, inventory, HRMS & CRM in one platform. Free demo.',
    url: 'https://www.isarvaerp.com',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP – Business, POS & Accounting Software',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA ERP – Business, POS & Accounting Software',
    description: 'Cloud ERP software in India: Restaurant POS, GST billing, inventory, HRMS & CRM in one platform. Free demo.',
    images: ['/isarva-og.jpg'],
  },
};

export default async function HomePage() {
  const content = await getContent('IN');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeGraph())} />
      <MainPageContent countryCode="IN" content={content} />
    </>
  );
}
