import CrmPageContent from '../../components/crm/CrmPageContent';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

export const metadata = {
  title: 'ISARVA CRM – Lead Management & Sales Pipeline Software',
  description: 'Capture leads, track deals on a visual pipeline and send GST quotations in one click with ISARVA CRM, on web and mobile. Book a free demo today.',
  keywords: 'CRM software India, Lead management software, Kanban sales pipeline, GST quotation software, Mobile CRM app, B2B sales management, Cloud CRM',
  alternates: {
    canonical: 'https://www.isarvaerp.com/crm',
  },
  openGraph: {
    title: 'ISARVA CRM – Lead Management & Sales Pipeline Software',
    description: 'Capture inbound leads, track visual Kanban deals, generate instant GST quotations and boost team productivity with ISARVA CRM.',
    url: 'https://www.isarvaerp.com/crm',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og/crm-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/crm-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA CRM Dashboard Interface',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA CRM – High-Velocity Sales & Customer Intelligence Platform',
    description: 'Capture leads, track visual deals, generate instant GST quotes, and empower field teams on mobile & web.',
    images: ['/images/og/crm-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/crm',
  name: 'ISARVA CRM',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/crm-og.jpg'
});

export default function CrmPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <CrmPageContent />
    </>
  );
}
