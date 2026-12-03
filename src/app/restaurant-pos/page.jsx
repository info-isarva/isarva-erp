import PosPageContent from '../../components/pos/PosPageContent';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

export const metadata = {
  title: 'ISARVA Restaurant POS – Billing, KDS & Table Management',
  description: 'Restaurant POS with live floor plans, kitchen display (KDS), split billing, delivery app sync, recipe inventory and GST/ZATCA invoices. Book a free demo.',
  keywords: 'Restaurant POS software India, Restaurant POS Saudi Arabia, Kitchen Display System KDS, Restaurant floor management, ZATCA Phase 2 POS, HungerStation POS integration, Jahez POS integration, Cloud restaurant billing, Dine-in and QSR billing',
  alternates: {
    canonical: 'https://www.isarvaerp.com/restaurant-pos',
  },
  openGraph: {
    title: 'ISARVA Restaurant POS – Billing, KDS & Table Management',
    description: 'Manage floor tables, fire kitchen display orders, split checks, sync delivery aggregators, and print compliant ZATCA & GST invoices with ISARVA Restaurant POS.',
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
    title: 'ISARVA Restaurant POS – Floor, Kitchen & Cloud Billing Platform',
    description: 'Seat guests on visual floor plans, fire KOT to kitchen displays, split bills, and print compliant receipts.',
    images: ['/images/og/restaurant-pos-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/restaurant-pos',
  name: 'ISARVA Restaurant POS',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/restaurant-pos-og.jpg'
});

export default function RestaurantPosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <PosPageContent />
    </>
  );
}
