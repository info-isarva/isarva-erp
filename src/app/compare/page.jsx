import SiteShell from '../../components/article/SiteShell';
import CardLinks from '../../components/article/CardLinks';
import { PageIntro } from '../../components/article/ArticleParts';
import { COMPARISONS } from '../../lib/comparisons';
import { pageMetadata } from '../../lib/page-metadata';
import { jsonLdHtml, webPageGraph } from '../../lib/structured-data';

const title = 'Compare ISARVA with Petpooja, Foodics, Tally & Zoho';
const description = 'Fair, dated comparisons of ISARVA with Petpooja, Foodics, TallyPrime and Zoho Books.';

export const metadata = pageMetadata({
  path: '/compare',
  title,
  description,
  keywords: 'ISARVA comparison, Petpooja alternative, Foodics alternative, Tally alternative, Zoho Books alternative',
  image: '/images/og/compare-og.jpg',
});

export default function ComparePage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(webPageGraph({ path: '/compare', name: title, description, breadcrumbName: 'Compare' }))} />
      <PageIntro
        eyebrow="Compare"
        title="How ISARVA compares with other software"
        highlight="other software"
        text="Each page lists what both products offer, who each one suits, and the public pages we read."
        path="/compare"
        dateLabel="Facts checked"
        crumbs={[['Compare']]}
      />
      <section className="section-padding-sm">
        <div className="site-container">
          <CardLinks
            label="All comparisons"
            items={COMPARISONS.map(({ slug, rival, text, product }) => ({
              href: `/compare/${slug}`,
              tag: product,
              title: `ISARVA vs ${rival}`,
              text,
              cta: `Compare with ${rival}`,
            }))}
          />
        </div>
      </section>
    </SiteShell>
  );
}
