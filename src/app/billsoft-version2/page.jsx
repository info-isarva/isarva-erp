import BillsoftV2Content from '../../components/billsoft/BillsoftV2Content';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

// BillSoft page version 2 (unlinked, for review). Kept out of search results until it replaces /billsoft.
export const metadata = {
  title: 'Isarva Billing Software (Version 2 Preview)',
  description: 'GST billing software for growing companies in India: sales, purchase, inventory, payments and multi-branch control with AI insights. Book a free demo.',
  keywords: 'Isarva Billing Software, BillSoft, GST billing software India, multi-branch billing software, E-Way bill and E-Invoice software, barcode billing software, inventory and purchase software, Tally integration, billing software for small business',
  alternates: {
    canonical: 'https://www.isarvaerp.com/billsoft-version2',
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Isarva Billing Software (Version 2 Preview)',
    description: 'GST billing software for growing companies in India: sales, purchase, inventory, payments and multi-branch control with AI insights. Book a free demo.',
    url: 'https://www.isarvaerp.com/billsoft-version2',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og/billsoft-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/billsoft-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Isarva Billing Software dashboard',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isarva Billing Software (Version 2 Preview)',
    description: 'GST billing software for growing companies in India: sales, purchase, inventory, payments and multi-branch control with AI insights. Book a free demo.',
    images: ['/images/og/billsoft-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/billsoft-version2',
  name: 'Isarva Billing Software',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/billsoft-og.jpg'
});

export default function BillsoftVersion2Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <BillsoftV2Content />
    </>
  );
}
