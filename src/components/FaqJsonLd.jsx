import { faqPageSchema, jsonLdHtml } from '../lib/structured-data';

// Tells search engines and AI tools which questions a page answers. Pass the same list the visitor sees.
export default function FaqJsonLd({ faqs }) {
  if (!faqs?.length) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqPageSchema(faqs))} />;
}
