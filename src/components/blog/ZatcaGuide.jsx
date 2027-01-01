import Link from 'next/link';
import DataTable from '../article/DataTable';
import FaqList from '../article/FaqList';
import { Block, Points, Sources } from '../article/ArticleParts';

const FAQS = [
  { q: 'Who is in ZATCA Wave 25?', a: 'Businesses with VAT-liable revenue above SAR 187,500 in any year from 2022 to 2025. They must connect to the Fatoora platform by 1 February 2027.' },
  { q: 'What is the difference between Phase 1 and Phase 2?', a: 'In Phase 1 you create and store electronic invoices. In Phase 2 your system also connects to ZATCA and shares each invoice in a set format.' },
  { q: 'Do restaurants and shops need Phase 2?', a: 'Yes, once their wave starts. Most of their bills are simplified invoices, which are given to the customer at once and reported to ZATCA within 24 hours.' },
  { q: 'How will I know my wave?', a: 'ZATCA tells the businesses in each wave at least six months ahead. Also check your own revenue against the published limits, and keep your ZATCA contact details current.' },
];

export default function ZatcaGuide() {
  return (
    <>
      <Block id="short-answer" title="The short answer" highlight="short answer">
        <p>
          Phase 2 means your billing system must connect to ZATCA&rsquo;s Fatoora platform. Businesses join in waves, based on
          VAT revenue. Wave 25 reaches those above SAR 187,500 and has a deadline of 1 February 2027.
        </p>
        <DataTable
          caption="ZATCA e-invoicing phases and recent waves"
          head={['Stage', 'Who it covers', 'Date']}
          rows={[
            ['Phase 1: create e-invoices', 'Resident businesses registered for VAT', '4 December 2021'],
            ['Phase 2: connect to ZATCA', 'Starts in waves, largest first', 'From 1 January 2023'],
            ['Wave 24', 'VAT revenue above SAR 375,000 in 2022, 2023 or 2024', 'By 30 June 2026'],
            ['Wave 25', 'VAT revenue above SAR 187,500 in any year from 2022 to 2025', 'By 1 February 2027'],
          ]}
        />
      </Block>
      <Block id="invoice-types" title="Two invoice types, two rules" highlight="two rules">
        <DataTable
          caption="Standard and simplified tax invoices under ZATCA Phase 2"
          head={['', 'Tax invoice', 'Simplified tax invoice']}
          rows={[
            ['Used for', 'Sales to other businesses (B2B)', 'Sales to consumers (B2C)'],
            ['Arabic name', <span key="b2b" lang="ar" dir="rtl">فاتورة ضريبية</span>, <span key="b2c" lang="ar" dir="rtl">فاتورة ضريبية مبسطة</span>],
            ['What ZATCA does', 'Clears it before you share it', 'Receives a report within 24 hours'],
            ['Typical user', 'Wholesaler, contractor, service company', 'Restaurant, café, shop'],
          ]}
        />
      </Block>
      <Block id="requirements" title="What your system must do" highlight="must do">
        <Points
          items={[
            'Create invoices as XML, or as PDF/A-3 with the XML inside.',
            'Give each invoice a unique ID (UUID) and link it to the one before it.',
            'Add a cryptographic stamp and a QR code to simplified invoices.',
            'Connect to ZATCA through its API, and handle rejections and retries.',
            'Stop anyone from editing or deleting an issued invoice.',
            'Show the invoice in Arabic. Other languages can sit beside it.',
          ]}
        />
      </Block>
      <Block id="plan" title="A simple plan for Wave 25" highlight="Wave 25">
        <Points
          ordered
          items={[
            'Add up your VAT revenue for 2022, 2023, 2024 and 2025. If any year is above SAR 187,500, plan for 1 February 2027.',
            'List every place that issues bills: tills, delivery, online shop and office.',
            'Ask your software company whether it supports Phase 2 today, and ask to see it.',
            'Check your VAT number, Arabic trade name and address in the system.',
            'Register each device or system on the Fatoora portal with a one-time code.',
            'Test a sale, a refund and a credit note, then go live before the deadline.',
          ]}
        />
      </Block>
      <Block id="isarva" title="How ISARVA helps" highlight="ISARVA">
        <p>
          <Link href="/sa/restaurant-pos" className="font-semibold text-emerald-700 underline underline-offset-2">ISARVA Restaurant POS</Link>{' '}
          and <Link href="/sa/billsoft" className="font-semibold text-emerald-700 underline underline-offset-2">Billing Software</Link>{' '}
          add 15% VAT, print Arabic and English invoices with the QR code, and support Phase 2. The POS also shows a live queue of
          invoice status, so failed ones can be sent again.
        </p>
      </Block>
      <Block id="faq" title="Common questions" highlight="questions"><FaqList faqs={FAQS} /></Block>
      <Sources
        note="This is general information, not tax advice. We checked these pages in December 2026. Confirm your wave with ZATCA."
        items={[
          ['ZATCA: roll-out phases', 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx'],
          ['ZATCA: Wave 24 announcement', 'https://zatca.gov.sa/en/Pages/news-1426.aspx'],
          ['EY: Wave 25 of Phase 2', 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration'],
          ['ZATCA: e-invoice specifications', 'https://zatca.gov.sa/en/E-Invoicing/SystemsDevelopers/Pages/E-Invoice-specifications.aspx'],
        ]}
      />
    </>
  );
}
