const TERMS = [
  { label: 'Fee', value: 'One flat monthly fee. No success fees. We’ll go through the details on a call.' },
  { label: 'Who it’s for', value: 'PE-backed IT MSP platforms buying add-ons. Also independent sponsors, search funds, family offices and lower-middle-market PE firms buying IT MSPs.' },
  { label: 'What we aren’t', value: 'A broker, a banker or an M&A advisor. We don’t represent buyers or sellers, and we don’t raise capital.' },
  { label: 'Where we work', value: 'From Dhaka, Bangladesh, on US hours.' },
];

export default function Terms() {
  return (
    <section className="section" aria-labelledby="terms-title">
      <div className="w split">
        <h2 id="terms-title" className="t-h2">The terms</h2>
        <dl className="terms">
          {TERMS.map(t => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
