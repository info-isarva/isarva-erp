import DataTable from '../article/DataTable';
import { renderTitleWithGradient } from '../../lib/render-title';

const FACTS = [
  ['Legal name', 'ISARVA Infotech Private Limited'],
  ['Founded', '2010'],
  ['Head office', 'Bajpe, Mangalore, Karnataka, India'],
  ['Other locations', 'Bangalore (India), Dubai (UAE) and the United Kingdom'],
  ['Markets for ISARVA ERP', 'India and Saudi Arabia'],
  ['Products', 'Restaurant POS, Billing Software (BillSoft), HRMS & Payroll, CRM & Sales'],
  ['Tax and payroll rules covered', 'India: GST, e-invoice, E-Way Bill, PF, ESI, TDS. Saudi Arabia: 15% VAT, ZATCA e-invoicing, WPS'],
  ['Contact', 'marketing@isarvait.com, +91 9902863697'],
];

export default function AboutFacts() {
  return (
    <section className="section-padding-sm bg-white">
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">COMPANY FACTS</span>
          <h2>{renderTitleWithGradient('ISARVA Infotech at a glance')}</h2>
        </div>
        <DataTable caption="Company facts about ISARVA Infotech" head={['Fact', 'Detail']} rows={FACTS} />
      </div>
    </section>
  );
}
