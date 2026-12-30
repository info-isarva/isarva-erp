import BankingPageContent from '../../../components/banking/BankingPageContent';
import { ORGANIZATION, SITE_URL, breadcrumb, jsonLdHtml } from '../../../lib/structured-data';

const path = '/verticals/banking-financial-services';
const title = 'Banking & Financial Services Software | ISARVA';
const description =
  'Digital solutions for banks and financial companies: modernise old systems, launch mobile services, use your data and build banking websites and software.';
const url = `${SITE_URL}${path}`;
const ogImage = '/images/og/why-choose-us-og.jpg';

export const metadata = {
  title,
  description,
  keywords:
    'banking software solutions, financial services software, banking software development, banking website development, legacy banking modernization, mobile banking solutions, retail banking software, corporate banking software',
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImage,
        secureUrl: `${SITE_URL}${ogImage}`,
        width: 1200,
        height: 630,
        alt: 'ISARVA solutions for banking and financial services',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Banking & Financial Services solutions',
      description,
      url,
      provider: { '@id': ORGANIZATION['@id'] },
      areaServed: ['IN', 'SA'],
    },
    ORGANIZATION,
    breadcrumb(path, 'Banking & Financial Services'),
  ],
};

export default function BankingVerticalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <BankingPageContent />
    </>
  );
}
