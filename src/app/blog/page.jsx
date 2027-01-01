import SiteShell from '../../components/article/SiteShell';
import CardLinks from '../../components/article/CardLinks';
import { PageIntro } from '../../components/article/ArticleParts';
import { POSTS } from '../../lib/blog';
import { pageMetadata } from '../../lib/page-metadata';
import { jsonLdHtml, webPageGraph } from '../../lib/structured-data';

const title = 'ISARVA Blog – GST and ZATCA E-Invoicing Guides';
const description = 'Plain guides to GST e-invoicing in India and ZATCA Phase 2 in Saudi Arabia, with dates and checklists.';

export const metadata = pageMetadata({
  path: '/blog',
  title,
  description,
  keywords: 'GST e-invoicing guide, ZATCA Phase 2 guide, billing compliance, ERP blog',
  image: '/images/og/blog-og.jpg',
});

export default function BlogPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(webPageGraph({ path: '/blog', name: title, description, breadcrumbName: 'Blog' }))} />
      <PageIntro
        eyebrow="Guides & Blog"
        title="Plain guides to billing and tax rules"
        highlight="billing and tax rules"
        text="Short, dated answers on e-invoicing in India and Saudi Arabia, with links to the official pages."
        path="/blog"
        crumbs={[['Blog']]}
      />
      <section className="section-padding-sm">
        <div className="site-container">
          <CardLinks
            label="All guides"
            items={POSTS.map(({ slug, tag, heading, description: text }) => ({ href: `/blog/${slug}`, tag, title: heading, text, cta: 'Read the guide' }))}
          />
        </div>
      </section>
    </SiteShell>
  );
}
