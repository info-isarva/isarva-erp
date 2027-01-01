import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { formatDate, lastModifiedFor } from '../../lib/routes';
import { renderTitleWithGradient } from '../../lib/render-title';

export function PageIntro({ eyebrow, title, highlight, text, crumbs, path, dateLabel = 'Last updated', children }) {
  const updated = lastModifiedFor(path);
  return (
    <section className="hero-padding bg-emerald-50/60">
      <div className="site-container">
        <div className="mx-auto max-w-4xl text-center lg:text-left">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-600">
            <ol className="flex flex-wrap justify-center gap-x-2 lg:justify-start">
              <li><Link href="/" className="underline underline-offset-2 hover:text-emerald-700">Home</Link></li>
              {crumbs.map(([label, href]) => (
                <li key={label}>
                  <span aria-hidden="true">/ </span>
                  {href ? <Link href={href} className="underline underline-offset-2 hover:text-emerald-700">{label}</Link> : <span aria-current="page">{label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <span className="section-eyebrow mb-3">{eyebrow}</span>
          <h1 className="mb-4">{renderTitleWithGradient(title, highlight)}</h1>
          <p className="mb-4">{text}</p>
          {updated && (
            <span className="text-sm font-semibold text-slate-600">
              {dateLabel}: <time dateTime={updated}>{formatDate(updated)}</time>
            </span>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

// One block of an article: heading, then paragraphs, lists and tables.
export function Block({ id, title, highlight, children }) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4 text-left">
      <h2>{renderTitleWithGradient(title, highlight)}</h2>
      {children}
    </section>
  );
}

export function Points({ items, ordered = false }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={`space-y-2 pl-5 text-base text-slate-700 marker:text-emerald-700 ${ordered ? 'list-decimal' : 'list-disc'}`}>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </List>
  );
}

export function Sources({ items, note }) {
  return (
    <Block id="sources" title="Sources" highlight="Sources">
      {note && <p>{note}</p>}
      <ul className="space-y-2">
        {items.map(([label, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-sm font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900">
              {label} <ExternalLink size={13} aria-hidden="true" className="mt-1 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </Block>
  );
}
