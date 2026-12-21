import PosPageContent from '../../components/pos/PosPageContent';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

export const metadata = {
  title: 'ISARVA Restaurant POS India – GST Billing, KDS & Swiggy/Zomato',
  description: 'India Restaurant POS with live floor plans, kitchen display (KDS), split billing, UPI, Swiggy & Zomato sync, accounting exports, loyalty, and GST invoicing.',
  keywords: 'Restaurant POS software India, GST restaurant billing software, Kitchen Display System KDS, Swiggy Zomato POS integration, Restaurant floor management, Cloud restaurant billing India, Dine-in and QSR billing, Restaurant accounting export Zoho QuickBooks',
  alternates: {
    languages: {
      'en-IN': 'https://www.isarvaerp.com/restaurant-pos',
      'en-SA': 'https://www.isarvaerp.com/sa/restaurant-pos',
      'x-default': 'https://www.isarvaerp.com/restaurant-pos',
    },
    canonical: 'https://www.isarvaerp.com/restaurant-pos',
  },
  openGraph: {
    title: 'ISARVA Restaurant POS India – GST Billing, KDS & Swiggy/Zomato',
    description: 'Manage floor tables, fire kitchen display orders, split checks, sync Swiggy & Zomato, export to Zoho Books/QuickBooks, and print GST-compliant invoices.',
    url: 'https://www.isarvaerp.com/restaurant-pos',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og/restaurant-pos-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/restaurant-pos-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA Restaurant POS Live Floor Plan and Table Status',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA Restaurant POS India – Floor, Kitchen & GST Billing',
    description: 'Seat guests on visual floor plans, fire KOT to kitchen displays, split bills, sync Swiggy & Zomato, and print GST-compliant receipts.',
    images: ['/images/og/restaurant-pos-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/restaurant-pos',
  name: 'ISARVA Restaurant POS India',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/restaurant-pos-og.jpg'
});

export default function RestaurantPosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <PosPageContent initialCountry="IN" />
    </>
  );
}
