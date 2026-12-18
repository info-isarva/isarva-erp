import HomeV3Content from '../../components/home-v3/HomeV3Content';

// Home page version 3 (unlinked, for review): animated banner and drawn product cards.
// Kept out of search results until it replaces the live home page.
export const metadata = {
  title: 'ISARVA ERP – Home (Version 3 Preview)',
  description: 'ISARVA ERP helps businesses manage restaurant POS, GST accounting, inventory, payroll, HRMS and CRM in one integrated business management platform.',
  alternates: {
    canonical: 'https://www.isarvaerp.com/home-version3',
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'ISARVA ERP – Home (Version 3 Preview)',
    description: 'ISARVA ERP helps businesses manage restaurant POS, GST accounting, inventory, payroll, HRMS and CRM in one integrated business management platform.',
    url: 'https://www.isarvaerp.com/home-version3',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP – Business Management, POS & Accounting Software',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA ERP – Home (Version 3 Preview)',
    description: 'ISARVA ERP helps businesses manage restaurant POS, GST accounting, inventory, payroll, HRMS and CRM in one integrated business management platform.',
    images: ['/isarva-og.jpg'],
  },
};

export default function HomeVersion3Page() {
  return <HomeV3Content initialCountry="IN" />;
}
