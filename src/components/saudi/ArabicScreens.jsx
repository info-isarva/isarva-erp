// Drawn Arabic (right-to-left) examples for the Saudi pages. They are illustrations with sample data, not screenshots.
const sar = (amount) => amount.toLocaleString('en-US', { minimumFractionDigits: 2 });

function Screen({ title, note, tone, label, children }) {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div lang="ar" dir="rtl" className={`overflow-hidden rounded-3xl border bg-white text-right ${tone.card}`}>
        <div className={`px-5 py-4 text-white ${tone.bar}`}>
          <span className="block text-lg font-bold">{title}</span>
          <span className="block text-sm">{note}</span>
        </div>
        <div className="p-5">{children}</div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-slate-600">{label}</figcaption>
    </figure>
  );
}

function Lines({ rows }) {
  return (
    <dl className="divide-y divide-slate-100 text-sm">
      {rows.map(([name, amount]) => (
        <div key={name} className="flex justify-between gap-4 py-2.5">
          <dt className="text-slate-700">{name}</dt>
          <dd dir="ltr" className="font-semibold tabular-nums text-slate-900">{typeof amount === 'number' ? sar(amount) : amount}</dd>
        </div>
      ))}
    </dl>
  );
}

function Total({ name, amount, tone }) {
  return (
    <div className={`mt-3 flex justify-between gap-4 rounded-xl px-4 py-3 font-bold ${tone.total}`}>
      <span>{name}</span>
      <span dir="ltr" className="tabular-nums">SAR {sar(amount)}</span>
    </div>
  );
}

// Drawn pattern, not a scannable code.
function QrPattern() {
  const cells = '111010111101000101111010111000101000111011101010011101001';
  return (
    <svg viewBox="0 0 8 8" className="h-16 w-16 shrink-0 text-slate-900" aria-hidden="true">
      {[...cells].map((on, i) => on === '1' && <rect key={i} x={i % 8} y={Math.floor(i / 8)} width="1" height="1" fill="currentColor" />)}
    </svg>
  );
}

const GREEN = { card: 'card-shadow-emerald', bar: 'bg-emerald-700', total: 'bg-emerald-50 text-emerald-900' };
const BLUE = { card: 'card-shadow-blue', bar: 'bg-blue-700', total: 'bg-blue-50 text-blue-900' };
const PURPLE = { card: 'card-shadow-purple', bar: 'bg-purple-700', total: 'bg-purple-50 text-purple-900' };
const ORANGE = { card: 'card-shadow-orange', bar: 'bg-orange-700', total: 'bg-orange-50 text-orange-900' };

export function ArabicReceipt() {
  return (
    <Screen title="فاتورة ضريبية مبسطة" note="قسم العائلات، طاولة 7" tone={GREEN} label="Illustration: a simplified tax invoice for a family-section table, in Arabic.">
      <Lines rows={[['كبسة دجاج', 40], ['حمص', 12], ['ليمون بالنعناع', 8], ['المجموع قبل الضريبة', 60], ['ضريبة القيمة المضافة 15%', 9]]} />
      <Total name="الإجمالي" amount={69} tone={GREEN} />
      <div className="mt-4 flex items-center gap-4 text-sm text-slate-700">
        <QrPattern />
        <span>الدفع: مدى<br />شكرًا لزيارتكم</span>
      </div>
    </Screen>
  );
}

export function ArabicInvoice() {
  return (
    <Screen title="فاتورة ضريبية" note="فاتورة بين منشأتين، الرياض" tone={BLUE} label="Illustration: a B2B tax invoice in Arabic with 15% VAT.">
      <Lines rows={[['رفوف مستودع (10)', 2500], ['خدمة التركيب', 1500], ['المجموع قبل الضريبة', 4000], ['ضريبة القيمة المضافة 15%', 600]]} />
      <Total name="الإجمالي شامل الضريبة" amount={4600} tone={BLUE} />
      <div className="mt-4 flex items-center gap-4 text-sm text-slate-700">
        <QrPattern />
        <span>الحالة: تم الاعتماد من الهيئة</span>
      </div>
    </Screen>
  );
}

export function ArabicPayslip() {
  return (
    <Screen title="قسيمة الراتب" note="ديسمبر 2026، فرع جدة" tone={PURPLE} label="Illustration: a payslip in Arabic for a Saudi employee on the 9.75% GOSI rate.">
      <Lines rows={[['الراتب الأساسي', 8000], ['بدل السكن', 2000], ['بدل النقل', 800], ['التأمينات الاجتماعية', '- 975.00']]} />
      <Total name="صافي الراتب" amount={9825} tone={PURPLE} />
      <span className="mt-4 block text-sm text-slate-700">تنبيه: تنتهي 3 إقامات خلال 60 يومًا</span>
    </Screen>
  );
}

export function ArabicPipeline() {
  const stages = [['عميل جديد', 'مقهى في الخبر', 12000], ['تم التواصل', 'مصنع في الدمام', 48000], ['عرض سعر', 'متاجر في جدة', 36500], ['تم الاتفاق', 'مطاعم في الرياض', 64000]];
  return (
    <Screen title="مسار المبيعات" note="4 فرص مفتوحة" tone={ORANGE} label="Illustration: a sales pipeline in Arabic with values in riyals.">
      <ol className="space-y-3">
        {stages.map(([stage, customer, value]) => (
          <li key={stage} className={`rounded-xl px-4 py-3 text-sm ${ORANGE.total}`}>
            <span className="block font-bold">{stage}</span>
            <span className="flex justify-between gap-4"><span>{customer}</span><span dir="ltr" className="tabular-nums">SAR {value.toLocaleString('en-US')}</span></span>
          </li>
        ))}
      </ol>
    </Screen>
  );
}
