import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteShell from '../../../components/article/SiteShell';
import DataTable from '../../../components/article/DataTable';
import FaqList from '../../../components/article/FaqList';
import { Block, PageIntro, Points, Sources } from '../../../components/article/ArticleParts';
import { COMPARISONS, comparisonBySlug } from '../../../lib/comparisons';
import { pageMetadata } from '../../../lib/page-metadata';
import { jsonLdHtml, webPageGraph } from '../../../lib/structured-data';

export const dynamicParams = false;

export const generateStaticParams = () => COMPARISONS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, description, rival } = comparisonBySlug(slug);
  return pageMetadata({
    path: `/compare/${slug}`,
    title,
    description,
    keywords: `ISARVA vs ${rival}, ${rival} alternative, ${rival} comparison`,
    image: '/images/og/compare-og.jpg',
  });
}

export default async function ComparisonPage({ params }) {
  const { slug } = await params;
  const item = comparisonBySlug(slug);
  const path = `/compare/${slug}`;
  const name = `ISARVA vs ${item.rival}`;

  return (
    <SiteShell product={item.product}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(webPageGraph({ path, name: item.title, description: item.description, breadcrumbName: name }))}
      />
      <PageIntro
        eyebrow="Comparison"
        title={name}
        highlight={item.rival}
        text={item.text}
        path={path}
        dateLabel="Facts checked"
        crumbs={[['Compare', '/compare'], [name]]}
      />
      <article className="section-padding-sm">
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-12">
            <Block id="table" title={`${name}, side by side`} highlight="side by side">
              <DataTable caption={`${name} feature and price comparison`} head={['Area', 'ISARVA', item.rival]} rows={item.rows} />
              <p>&ldquo;Not stated&rdquo; means we did not find it on the pages listed under Sources. It does not mean the product lacks it.</p>
            </Block>
            <Block id="choose-isarva" title="Choose ISARVA if" highlight="ISARVA">
              <Points items={item.chooseUs} />
            </Block>
            <Block id="choose-other" title={`Choose ${item.rival} if`} highlight={item.rival}>
              <Points items={item.chooseThem} />
            </Block>
            <Link href={item.productHref} className="btn-brand-outline">
              <span>See {item.productLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Block id="faq" title="Common questions" highlight="questions">
              <FaqList faqs={item.faqs} />
            </Block>
            <Sources items={item.sources} />
            <p>
              We make ISARVA, so check both products yourself. {item.rival} and its logo belong to their owner, which has not
              endorsed this page. Prices and features change. If something here is out of date, tell us at{' '}
              <a href="mailto:marketing@isarvait.com" className="underline underline-offset-2">marketing@isarvait.com</a>.
            </p>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
