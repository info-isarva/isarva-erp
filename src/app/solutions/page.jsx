import SolutionsContent from '../../components/solutions/SolutionsContent';
import { lastModifiedFor } from '../../lib/routes';
import { ORGANIZATION, jsonLdHtml } from '../../lib/structured-data';

export const metadata = {
  title: 'ERP Solutions – POS, Accounting, HRMS & CRM | ISARVA ERP',
  description:
    'ERP solutions in one platform: POS, BillSoft, HRMS & CRM with India GST & Saudi ZATCA built in. Free demo.',
  keywords:
    'ERP Solutions, Business Management Software, Restaurant POS Software, BillSoft Accounting, GST Invoicing Software, HRMS and Payroll Software, CRM Software India, Multi-Branch ERP, ZATCA e-Invoicing ERP',
  alternates: {
    canonical: 'https://www.isarvaerp.com/solutions',
  },
  openGraph: {
    title: 'ERP Solutions – POS, Accounting, HRMS & CRM | ISARVA ERP',
    description:
      'From point-of-sale and GST-compliant accounting to multi-branch HRMS and automated customer pipelines — discover how ISARVA ERP connects every corner of your business.',
    url: 'https://www.isarvaerp.com/solutions',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP Solutions — Integrated Business Suites',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ERP Solutions – POS, Accounting, HRMS & CRM | ISARVA ERP',
    description:
      'From point-of-sale and GST-compliant accounting to multi-branch HRMS and automated customer pipelines.',
    images: ['/isarva-og.jpg'],
  },
};

const SOLUTIONS_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.isarvaerp.com/solutions#webpage',
      url: 'https://www.isarvaerp.com/solutions',
      name: 'ERP Solutions – POS, Accounting, HRMS & CRM | ISARVA ERP',
      description:
        'Explore the full suite of modular and interconnected cloud business software from ISARVA ERP.',
      dateModified: lastModifiedFor('/solutions'),
      publisher: { '@id': ORGANIZATION['@id'] },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.isarvaerp.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Solutions',
            item: 'https://www.isarvaerp.com/solutions',
          },
        ],
      },
    },
    {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'SoftwareApplication',
          position: 1,
          name: 'ISARVA Restaurant POS Software',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Android, iOS, Windows',
          url: 'https://www.isarvaerp.com/restaurant-pos',
        },
        {
          '@type': 'SoftwareApplication',
          position: 2,
          name: 'ISARVA BillSoft Accounting Software',
          applicationCategory: 'FinancialApplication',
          operatingSystem: 'Web, Windows, Cloud',
          url: 'https://www.isarvaerp.com/billsoft',
        },
        {
          '@type': 'SoftwareApplication',
          position: 3,
          name: 'ISARVA HRMS & Payroll Management',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Android, iOS',
          url: 'https://www.isarvaerp.com/hrms',
        },
        {
          '@type': 'SoftwareApplication',
          position: 4,
          name: 'ISARVA CRM & Sales Pipeline',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Cloud',
          url: 'https://www.isarvaerp.com/crm',
        },
      ],
    },
    ORGANIZATION,
  ],
};

export default function SolutionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(SOLUTIONS_JSON_LD)} />
      <SolutionsContent />
    </>
  );
}
