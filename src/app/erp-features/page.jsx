import ErpFeaturesPageContent from '../../components/erp-features/ErpFeaturesPageContent';
import { getSiteDetails } from '../../lib/content-store';
import { lastModifiedFor } from '../../lib/routes';
import { ORGANIZATION, jsonLdHtml } from '../../lib/structured-data';

const title = 'ERP Features – Everything Your Business Needs | ISARVA ERP';
const description =
  'ERP features: accounting, inventory, manufacturing, CRM, HRMS payroll & multi-branch, GST & ZATCA ready.';
const url = 'https://www.isarvaerp.com/erp-features';
const ogImage = '/images/erp-features/erp-features-og.jpg'; // 1200×630

// Details saved in /admin show here within about a minute.
export const revalidate = 60;

export const metadata = {
  title,
  description,
  keywords:
    'ERP features, financial management software, inventory management, CRM software India, HRMS software, project management ERP, analytics reporting ERP, multi-branch ERP',
  alternates: {
    canonical: url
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
        secureUrl: `https://www.isarvaerp.com${ogImage}`,
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP dashboard with revenue, orders and inventory charts',
        type: 'image/jpeg'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage]
  }
};

// Structured data: page + breadcrumb (static content, "<" escaped so it can never close the script tag)
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      dateModified: lastModifiedFor('/erp-features'),
      inLanguage: 'en-IN',
      publisher: { '@id': ORGANIZATION['@id'] },
      isPartOf: { '@type': 'WebSite', name: 'ISARVA ERP', url: 'https://www.isarvaerp.com' },
      primaryImageOfPage: { '@type': 'ImageObject', url: `https://www.isarvaerp.com${ogImage}`, width: 1200, height: 630 },
      breadcrumb: { '@id': `${url}#breadcrumb` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.isarvaerp.com' },
        { '@type': 'ListItem', position: 2, name: 'ERP Features', item: url }
      ]
    },
    ORGANIZATION
  ]
};

export default async function ErpFeaturesPage() {
  const siteDetails = await getSiteDetails();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <ErpFeaturesPageContent siteDetails={siteDetails} />
    </>
  );
}
