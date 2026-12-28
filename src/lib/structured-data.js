// Shared JSON-LD (schema.org) builders for page-level structured data.
// Organization details mirror the About page so every page references the same entity (@id).

export const SITE_URL = 'https://www.isarvaerp.com';

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'ISARVA Infotech Private Limited',
  alternateName: 'ISARVA ERP',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/isarva-logo.png`,
    width: 600,
    height: 240
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+91-9902863697',
    email: 'marketing@isarvait.com',
    areaServed: ['IN', 'SA']
  },
  sameAs: [
    'https://www.linkedin.com/company/isarvait',
    'https://www.facebook.com/IsarvaInfotech',
    'https://www.instagram.com/isarvait',
    'https://www.youtube.com/@isarvainfotech'
  ]
};

export const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'ISARVA ERP',
  url: `${SITE_URL}/`,
  publisher: { '@id': ORGANIZATION['@id'] }
};

export function breadcrumb(path, name) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` }
    ]
  };
}

// Product page: SoftwareApplication + breadcrumb. No price/rating fields until real data exists.
export function softwareProduct({ path, name, description, category, image }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}${path}#software`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        image: `${SITE_URL}${image}`,
        applicationCategory: category,
        operatingSystem: 'Web, Android, iOS',
        publisher: { '@id': ORGANIZATION['@id'] }
      },
      breadcrumb(path, name),
      ORGANIZATION
    ]
  };
}

// FAQ list: [{ q, a }] exactly as shown on the page
export function faqPageSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };
}

export function homeGraph() {
  return { '@context': 'https://schema.org', '@graph': [ORGANIZATION, WEBSITE] };
}

// Serialise for <script type="application/ld+json">; "<" escaped so content can never close the tag.
export function jsonLdHtml(data) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
