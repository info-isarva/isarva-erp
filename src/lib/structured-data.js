// Shared JSON-LD (schema.org) builders for page-level structured data.
// Organization details mirror the About page so every page references the same entity (@id).

import { lastModifiedFor } from './routes';

export const SITE_URL = 'https://www.isarvaerp.com';

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'ISARVA Infotech Private Limited',
  alternateName: 'ISARVA ERP',
  url: SITE_URL,
  foundingDate: '2010',
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/isarva-new-logo.png`,
    width: 400,
    height: 176
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+91-9902863697',
    email: 'marketing@isarvait.com',
    areaServed: ['IN', 'SA'],
    availableLanguage: ['English', 'Hindi', 'Arabic']
  },
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Bajpe',
      addressLocality: 'Mangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN'
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN'
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressCountry: 'AE'
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'United Kingdom',
      addressCountry: 'GB'
    }
  ],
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
  url: SITE_URL,
  publisher: { '@id': ORGANIZATION['@id'] }
};

export function breadcrumb(path, name) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` }
    ]
  };
}

// Product page: SoftwareApplication + breadcrumb + Organization. No price/rating fields until real data exists.
export function softwareProduct({ path, name, description, category, image, dateModified = lastModifiedFor(path) }) {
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
        dateModified,
        publisher: { '@id': ORGANIZATION['@id'] }
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${path}#webpage`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        dateModified,
        publisher: { '@id': ORGANIZATION['@id'] },
        breadcrumb: { '@id': `${SITE_URL}${path}#breadcrumb` }
      },
      breadcrumb(path, name),
      ORGANIZATION
    ]
  };
}

// Generic WebPage graph with entity, breadcrumb and freshness metadata.
export function webPageGraph({ path, name, description, breadcrumbName, dateModified = lastModifiedFor(path) }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${path}#webpage`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        dateModified,
        publisher: { '@id': ORGANIZATION['@id'] },
        breadcrumb: { '@id': `${SITE_URL}${path}#breadcrumb` }
      },
      breadcrumb(path, breadcrumbName),
      ORGANIZATION
    ]
  };
}

// Guide or blog post. The author is the company team until a named writer is added in lib/blog.js.
export function articleGraph({ path, heading, description, published, author, image }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${SITE_URL}${path}#article`,
        headline: heading,
        description,
        image: `${SITE_URL}${image}`,
        datePublished: published,
        dateModified: lastModifiedFor(path),
        inLanguage: 'en',
        mainEntityOfPage: `${SITE_URL}${path}`,
        author: {
          '@type': 'Organization',
          name: author.name,
          description: author.bio,
          url: `${SITE_URL}${author.href}`,
          parentOrganization: { '@id': ORGANIZATION['@id'] }
        },
        publisher: { '@id': ORGANIZATION['@id'] },
        breadcrumb: { '@id': `${SITE_URL}${path}#breadcrumb` }
      },
      breadcrumb(path, heading),
      ORGANIZATION
    ]
  };
}

// One entry per product that has a real price in lib/content/pricing.js; an empty list until then.
// Ratings are left out on purpose: add aggregateRating only from verified reviews shown on the page.
export function pricedProducts(products) {
  return products.flatMap(({ name, tagline, href, price }) => {
    const offers = [['IN', 'INR'], ['SA', 'SAR']]
      .filter(([country]) => price[country]?.monthly)
      .map(([country, priceCurrency]) => ({
        '@type': 'Offer',
        price: price[country].monthly,
        priceCurrency,
        eligibleRegion: country,
        url: `${SITE_URL}/pricing`
      }));
    if (!offers.length) return [];
    return [{
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}${href}#software`,
      name: `ISARVA ${name}`,
      description: tagline,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Android, iOS',
      offers
    }];
  });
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

export function homeGraph(path = '/') {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      WEBSITE,
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: path === '/sa' ? 'ISARVA ERP Saudi Arabia' : 'ISARVA ERP',
        dateModified: lastModifiedFor(path),
        isPartOf: { '@id': WEBSITE['@id'] },
        publisher: { '@id': ORGANIZATION['@id'] }
      }
    ]
  };
}

// Serialise for <script type="application/ld+json">; "<" escaped so content can never close the tag.
export function jsonLdHtml(data) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
