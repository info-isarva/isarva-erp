import Link from 'next/link';
import SiteShell from '../../components/article/SiteShell';
import { Block, PageIntro, Points } from '../../components/article/ArticleParts';
import { pageMetadata } from '../../lib/page-metadata';
import { jsonLdHtml, webPageGraph } from '../../lib/structured-data';

// TODO (legal): have a lawyer review this page before launch, above all sections 5, 8, 9 and 10.
const title = 'Terms of Service | ISARVA ERP';
const description = 'The terms for using the ISARVA ERP website, demos and software: accounts, payment, data and liability.';

export const metadata = pageMetadata({
  path: '/terms',
  title,
  description,
  keywords: 'ISARVA terms of service, ISARVA ERP terms and conditions, software terms of use',
});

const email = <a href="mailto:marketing@isarvait.com" className="underline underline-offset-2">marketing@isarvait.com</a>;

const SECTIONS = [
  { id: 'agreement', title: '1. About these terms', text: ['These terms are between you and ISARVA Infotech Private Limited, Bajpe, Mangalore, Karnataka, India ("ISARVA", "we"). They cover this website, product demos and our software: Restaurant POS, Billing Software (BillSoft), HRMS and CRM.', 'If you sign an order form or contract with us, and it says something different, the signed document applies.'] },
  { id: 'website', title: '2. Using this website', points: ['Use the site only for lawful purposes.', 'Do not try to break into it, overload it or copy it in bulk.', 'Send us correct details when you fill in a form.', 'Product pictures and sample figures are illustrations. Your screens may look different.'] },
  { id: 'demos', title: '3. Demos and quotes', text: ['Demos are free. Prices are given on request, and a quote is valid only for the period written on it. Features and limits depend on the plan and modules you choose.'] },
  { id: 'accounts', title: '4. Your account', points: ['Keep passwords and staff PINs private.', 'You are responsible for what people do with the logins you give them.', 'Tell us quickly if you think someone else has used your account.'] },
  { id: 'payment', title: '5. Fees and tax', text: ['Fees, billing dates and any refund terms are set out in your order form. Prices exclude 18% GST in India and 15% VAT in Saudi Arabia unless we say otherwise.'] },
  { id: 'your-data', title: '6. Your data', text: ['You own the business data you put into the software. We use it to provide, support and protect the service. Ask us for an export before your subscription ends.'], privacy: true },
  { id: 'compliance', title: '7. Tax and payroll rules', text: ['Our software helps you prepare GST, ZATCA, payroll and other records. You remain responsible for checking them and filing on time. Guides on this site are general information, not legal or tax advice.'] },
  { id: 'other-services', title: '8. Services from other companies', text: ['The software can connect to government portals, payment companies, delivery apps and messaging services. They have their own terms, and we do not control their uptime, changes or charges.'] },
  { id: 'liability', title: '9. Ownership and liability', text: ['ISARVA owns the software, website, name and logo. A subscription lets you use the software; it does not transfer ownership.', 'As far as the law allows, we are not liable for indirect losses such as lost profit. Any limit on our total liability is set out in your order form. Nothing here removes rights that the law says cannot be removed.'] },
  { id: 'law', title: '10. Ending, changes and law', text: ['Your order form says how either side can end a subscription. We may update these terms, and the date at the top shows the latest version.', 'These terms follow the laws of India. The courts in Mangalore, Karnataka, handle disputes unless your signed contract says otherwise.'] },
];

export default function TermsPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(webPageGraph({ path: '/terms', name: title, description, breadcrumbName: 'Terms of Service' }))} />
      <PageIntro eyebrow="Legal" title="Terms of Service" highlight="Service" text="The rules for using our website, demos and software, in plain words." path="/terms" crumbs={[['Terms of Service']]} />
      <article className="section-padding-sm">
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-10">
            {SECTIONS.map(({ id, title: heading, text = [], points, privacy }) => (
              <Block key={id} id={id} title={heading}>
                {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {points && <Points items={points} />}
                {privacy && <p>Our <Link href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link> explains how we handle personal data.</p>}
              </Block>
            ))}
            <Block id="contact" title="Questions about these terms">
              <p>Email {email} or call <a href="tel:+919902863697" className="underline underline-offset-2">+91 9902863697</a>.</p>
            </Block>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
