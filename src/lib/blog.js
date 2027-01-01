// Guides at /blog/<slug>. The article text lives in components/blog.
export const AUTHOR = {
  name: 'ISARVA Compliance & Product Team',
  // TODO (marketing): replace with a named writer and reviewer, with their role and experience.
  bio: 'The ISARVA team that builds and supports GST and ZATCA billing in BillSoft and ISARVA Restaurant POS. ISARVA Infotech has made business software in Mangalore, India, since 2010.',
  href: '/about',
};

export const POSTS = [
  {
    slug: 'gst-e-invoicing-guide',
    published: '2026-12-31',
    tag: 'India',
    title: 'GST E-Invoicing in India: Limits, Steps and Deadlines',
    heading: 'GST e-invoicing in India: a plain guide',
    highlight: 'a plain guide',
    description: 'Who needs a GST e-invoice, the ₹5 crore limit, the 30-day rule, IRN steps and common errors.',
    keywords: 'GST e-invoicing, e-invoice limit 5 crore, 30 day e-invoice rule, IRN, IRP, e-invoice software',
  },
  {
    slug: 'zatca-phase-2-guide',
    published: '2026-12-31',
    tag: 'Saudi Arabia',
    title: 'ZATCA Phase 2 Guide: Wave 25, Dates and Checklist',
    heading: 'ZATCA Phase 2 e-invoicing: a plain guide',
    highlight: 'a plain guide',
    description: 'ZATCA Phase 2 explained: Wave 24 and 25 dates, clearance, reporting, QR codes and a checklist.',
    keywords: 'ZATCA Phase 2, ZATCA wave 25, Fatoora integration, Saudi e-invoicing, simplified tax invoice, 15% VAT',
  },
];

export const postBySlug = (slug) => POSTS.find((post) => post.slug === slug);
