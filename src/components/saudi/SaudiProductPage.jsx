import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteShell, { DemoButton } from '../article/SiteShell';
import DataTable from '../article/DataTable';
import FaqList from '../article/FaqList';
import FlagIcon from '../FlagIcon';
import { Sources } from '../article/ArticleParts';
import { ArabicInvoice, ArabicPayslip, ArabicPipeline } from './ArabicScreens';
import { SAUDI_PRODUCTS } from '../../lib/saudi-products';
import { renderTitleWithGradient } from '../../lib/render-title';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

const SCREENS = { billsoft: ArabicInvoice, hrms: ArabicPayslip, crm: ArabicPipeline };

export default function SaudiProductPage({ id }) {
  const page = SAUDI_PRODUCTS[id];
  const ArabicScreen = SCREENS[id];

  return (
    <SiteShell country="SA" product={page.product}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(softwareProduct(page))} />

      <section className="hero-padding bg-slate-50">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <span className="section-eyebrow mb-3 inline-flex items-center gap-2"><FlagIcon country="SA" /> {page.eyebrow}</span>
              <h1 className="mb-4">{renderTitleWithGradient(page.heading, page.highlight)}</h1>
              <p className="mb-6 max-w-2xl">{page.intro}</p>
              <div className="flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
                <DemoButton className={page.button} />
                <Link href={page.moreHref} className="btn-brand-outline shrink-0 whitespace-nowrap"><span>{page.moreLabel}</span></Link>
              </div>
            </div>
            <ArabicScreen />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="site-container">
          <div className="section-header">
            <span className="section-eyebrow">In daily use</span>
            <h2>{renderTitleWithGradient(page.benefitsTitle)}</h2>
          </div>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.benefits.map(([title, text]) => (
              <li key={title} className={`${page.card} rounded-2xl border bg-white p-6 text-left`}>
                <h3 className="mb-2">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding-sm bg-slate-50">
        <div className="site-container">
          <div className="section-header">
            <span className="section-eyebrow">Saudi rules</span>
            <h2>{renderTitleWithGradient(page.tableTitle)}</h2>
          </div>
          <div className="mx-auto max-w-5xl">
            <DataTable caption={page.tableTitle} {...page.table} />
            <div className="mt-8 text-left">
              <h3 className="mb-2">{page.noteTitle}</h3>
              <p>{page.note}</p>
              {page.noteLink && (
                <Link href={page.noteLink[0]} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 underline underline-offset-2">
                  {page.noteLink[1]} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding-sm bg-white">
        <div className="site-container">
          <div className="section-header">
            <span className="section-eyebrow">Questions</span>
            <h2>{renderTitleWithGradient('Common questions in Saudi Arabia', 'Saudi Arabia')}</h2>
          </div>
          <div className="mx-auto max-w-4xl space-y-12">
            <FaqList faqs={page.faqs} />
            <Sources items={page.sources} note="Checked in December 2026. This is general information, not legal or tax advice." />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
