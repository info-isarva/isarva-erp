import BillsoftV2Content from '../../components/billsoft/BillsoftV2Content';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

export const metadata = {
  title: 'BillSoft – GST Billing & Accounting Software | ISARVA ERP',
  description: 'GST billing, IRN e-invoicing, e-way bills and multi-branch inventory for India and Saudi Arabia. Book a free demo.',
  keywords: 'BillSoft accounting software, GST billing software India, E-Invoicing IRN software, E-Way bill automation, Multi-branch accounting software, ZATCA Phase 2 billing Saudi Arabia, Inventory ERP, Party ledgers and SOA, Wholesale and retail billing software',
  alternates: {
    canonical: 'https://www.isarvaerp.com/billsoft',
    languages: {
      'en-IN': 'https://www.isarvaerp.com/billsoft',
      'en-SA': 'https://www.isarvaerp.com/sa/billsoft',
      'x-default': 'https://www.isarvaerp.com/billsoft',
    },
  },
  openGraph: {
    title: 'BillSoft – GST Billing & Accounting Software | ISARVA ERP',
    description: 'Transform billing, statutory GST/E-Invoicing, automated E-Way bills, multi-branch inventory, and AI financial reporting with BillSoft ERP in India and Saudi Arabia.',
    url: 'https://www.isarvaerp.com/billsoft',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og/billsoft-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/billsoft-og.jpg',
        width: 1200,
        height: 630,
        alt: 'BillSoft Accounting Software and AI Financial Dashboard',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BillSoft Accounting Software – GST Invoicing, E-Way Bill & Multi-Branch ERP',
    description: 'Empower your business with BillSoft ERP: 1-click E-Way bills, sub-second IRN E-invoices, multi-branch stock sync, and AI financial analytics.',
    images: ['/images/og/billsoft-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/billsoft',
  name: 'BillSoft Accounting',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/billsoft-og.jpg'
});

export default function BillsoftPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <BillsoftV2Content />
    </>
  );
}
