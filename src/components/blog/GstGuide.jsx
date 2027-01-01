import Link from 'next/link';
import DataTable from '../article/DataTable';
import FaqList from '../article/FaqList';
import { Block, Points, Sources } from '../article/ArticleParts';

const FAQS = [
  { q: 'What is the e-invoice turnover limit in India?', a: 'Businesses with total turnover (AATO) above ₹5 crore in any year since 2017-18 must create e-invoices for B2B sales. This has applied since 1 August 2023.' },
  { q: 'What is the 30-day rule?', a: 'Since 1 April 2025, businesses with turnover of ₹10 crore or more must report an e-invoice within 30 days of the invoice date. The portal rejects older documents.' },
  { q: 'Do I need an e-invoice for sales to consumers?', a: 'No. E-invoicing covers B2B sales, sales to government, exports, and related credit and debit notes. Ordinary consumer bills are outside it.' },
  { q: 'Can I edit an e-invoice after I get the IRN?', a: 'No. You can cancel it on the portal within 24 hours. After that, correct it with a credit or debit note.' },
];

export default function GstGuide() {
  return (
    <>
      <Block id="short-answer" title="The short answer" highlight="short answer">
        <p>
          If your turnover has been above ₹5 crore in any year since 2017-18, each B2B invoice must be registered on the
          government&rsquo;s Invoice Registration Portal (IRP). The portal returns a unique number (IRN) and a signed QR code.
          Without them, the invoice is not valid for GST, and your buyer may lose tax credit.
        </p>
        <DataTable
          caption="GST e-invoicing limits and dates"
          head={['Rule', 'Who it covers', 'Since']}
          rows={[
            ['E-invoice required', 'Turnover above ₹5 crore', '1 August 2023'],
            ['Report within 30 days', 'Turnover of ₹10 crore or more', '1 April 2025'],
            ['Cancel on the portal', 'Anyone with an IRN', 'Within 24 hours of the IRN'],
          ]}
        />
      </Block>
      <Block id="which-documents" title="Which documents need an IRN" highlight="need an IRN">
        <Points items={['Tax invoices to GST-registered buyers', 'Supplies to government bodies', 'Exports and supplies to Special Economic Zones', 'Credit notes and debit notes for any of these']} />
        <p>Some suppliers are exempt, including banks, insurers, goods transport agencies, passenger transport services, cinemas and SEZ units. Check the current notification for your case.</p>
      </Block>
      <Block id="steps" title="How it works, step by step" highlight="step by step">
        <Points
          ordered
          items={[
            'You create the invoice in your billing software.',
            'The software sends the details to the IRP in a fixed format.',
            'The IRP checks the data and looks for duplicates.',
            'It returns the IRN and a signed QR code.',
            'You print or send the invoice with the QR code on it.',
            'The details flow to your GST return, and can be used for the E-Way Bill.',
          ]}
        />
      </Block>
      <Block id="errors" title="Common reasons for rejection" highlight="rejection">
        <DataTable
          caption="Common e-invoice errors and fixes"
          head={['Problem', 'How to avoid it']}
          rows={[
            ['Wrong or cancelled buyer GSTIN', 'Check the GSTIN when you add the customer, not at billing time'],
            ['Same invoice number sent twice', 'Use one number series per branch, restarted each financial year'],
            ['Wrong HSN code or tax rate', 'Store both on the item, so nobody types them on a bill'],
            ['Invoice too old', 'Register on the day of billing, and check a pending list every week'],
            ['PIN code and state do not match', 'Pick the state from the PIN code in the address'],
          ]}
        />
      </Block>
      <Block id="checklist" title="Checklist before you start" highlight="before you start">
        <Points
          items={[
            'Check your highest yearly turnover since 2017-18, across all GSTINs on the same PAN.',
            'Create API access for your software on the e-invoice portal.',
            'Clean up customer GSTINs, addresses and PIN codes.',
            'Set HSN codes and tax rates on every item.',
            'Decide who checks failed invoices each day.',
            'Test an invoice, a credit note and a cancellation before going live.',
          ]}
        />
        <p>
          <Link href="/billsoft" className="font-semibold text-emerald-700 underline underline-offset-2">ISARVA Billing Software</Link>{' '}
          gets the IRN and QR code as you save the bill, and creates the E-Way Bill from the same data.
        </p>
      </Block>
      <Block id="faq" title="Common questions" highlight="questions"><FaqList faqs={FAQS} /></Block>
      <Sources
        note="This is general information, not tax advice. Rules change, so confirm with the GST portal or your accountant."
        items={[
          ['GST e-invoice portal', 'https://einvoice1.gst.gov.in/'],
          ['GST portal: notices and advisories', 'https://www.gst.gov.in/'],
          ['IndiaFilings: the 30-day e-invoice rule', 'https://www.indiafilings.com/learn/gst-einvoice-30-day-rule-10crore-turnover/'],
        ]}
      />
    </>
  );
}
