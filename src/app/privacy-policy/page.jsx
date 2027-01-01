import PrivacyPolicyContent from '../../components/privacy-policy/PrivacyPolicyContent';
import { lastModifiedFor } from '../../lib/routes';
import { SITE_URL, ORGANIZATION, breadcrumb, jsonLdHtml } from '../../lib/structured-data';

export const metadata = {
  title: 'Privacy Policy – ISARVA Infotech',
  description: 'How ISARVA Infotech protects personal data and your rights under GDPR & Indian data protection law.',
  keywords: 'Privacy Policy, Data Protection, GDPR, Isarva Infotech, Personal Data, Cookie Policy, Data Security, User Rights',
  alternates: {
    canonical: 'https://www.isarvaerp.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy – ISARVA Infotech',
    description: 'Your privacy matters. Read our commitment to data protection, transparency, and your rights at Isarva Infotech.',
    url: 'https://www.isarvaerp.com/privacy-policy',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA Infotech Privacy Policy and Data Governance',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy – ISARVA Infotech',
    description: 'Your privacy matters. Read our commitment to data protection, transparency, and your rights at Isarva Infotech.',
    images: ['/isarva-og.jpg'],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/privacy-policy#webpage`,
      name: metadata.title,
      description: metadata.description,
      url: `${SITE_URL}/privacy-policy`,
      dateModified: lastModifiedFor('/privacy-policy'),
      publisher: { '@id': ORGANIZATION['@id'] },
    },
    breadcrumb('/privacy-policy', 'Privacy Policy'),
    ORGANIZATION,
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <PrivacyPolicyContent />
    </>
  );
}
