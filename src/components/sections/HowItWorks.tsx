const STEPS = [
  'You tell us your buy box: sector, geography, size, ownership and deal type.',
  'We send deal drops, three companies at a time, with the research to judge each one.',
  'You pick the owners you want to meet, and we set up the introductions.',
];

export default function HowItWorks() {
  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="w">
        <h2 id="how-title" className="t-h2">How it works</h2>
        <ol className="flow">
          {STEPS.map(s => <li key={s}>{s}</li>)}
        </ol>
        <p className="flow-note">
          The first deal drop is free. On the monthly service, new drops keep coming. After the introduction, the
          conversation is between you and the owner. We don’t negotiate for or represent either side.
        </p>
      </div>
    </section>
  );
}
