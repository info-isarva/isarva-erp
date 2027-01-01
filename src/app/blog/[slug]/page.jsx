import Link from 'next/link';
import SiteShell from '../../../components/article/SiteShell';
import GstGuide from '../../../components/blog/GstGuide';
import ZatcaGuide from '../../../components/blog/ZatcaGuide';
import { PageIntro } from '../../../components/article/ArticleParts';
import { AUTHOR, POSTS, postBySlug } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/page-metadata';
import { lastModifiedFor } from '../../../lib/routes';
import { SITE_URL, articleGraph, jsonLdHtml } from '../../../lib/structured-data';

const BODIES = { 'gst-e-invoicing-guide': GstGuide, 'zatca-phase-2-guide': ZatcaGuide };

export const dynamicParams = false;

export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, description, keywords, published } = postBySlug(slug);
  const path = `/blog/${slug}`;
  return pageMetadata({
    path,
    title,
    description,
    keywords,
    image: `/images/og/${slug}-og.jpg`,
    type: 'article',
    article: { publishedTime: published, modifiedTime: lastModifiedFor(path), authors: [`${SITE_URL}${AUTHOR.href}`] },
  });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  const path = `/blog/${slug}`;
  const Body = BODIES[slug];

  return (
    <SiteShell product="Billing Software">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(articleGraph({ ...post, path, author: AUTHOR, image: `/images/og/${slug}-og.jpg` }))}
      />
      <PageIntro
        eyebrow={`${post.tag} guide`}
        title={post.heading}
        highlight={post.highlight}
        text={post.description}
        path={path}
        crumbs={[['Blog', '/blog'], [post.heading.split(':')[0]]]}
      >
        <span className="block text-sm text-slate-600">By <a href="#author" className="font-semibold underline underline-offset-2">{AUTHOR.name}</a></span>
      </PageIntro>
      <article className="section-padding-sm">
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-12">
            <Body />
            <aside id="author" className="card-shadow-emerald scroll-mt-28 rounded-2xl border border-emerald-200/80 bg-white p-6 text-left">
              <h2 className="as-h4 mb-2">About the author: {AUTHOR.name}</h2>
              <p className="mb-2">{AUTHOR.bio}</p>
              <Link href={AUTHOR.href} className="text-sm font-semibold text-emerald-700 underline underline-offset-2">About ISARVA Infotech</Link>
            </aside>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
