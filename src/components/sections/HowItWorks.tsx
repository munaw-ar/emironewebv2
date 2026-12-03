const STEPS = [
  {
    lead: 'You set the buy box.',
    body: 'Sector, geography, size range, ownership and deal type. If you run a platform, tell us what the add-on should bring, such as a new region or a service line.',
  },
  {
    lead: 'We send deal drops.',
    body: 'Each one is three companies that fit, with enough research to decide whether to pursue them. The first is free. On the monthly service, new drops keep coming.',
  },
  {
    lead: 'We introduce you to the owners.',
    body: 'Pick the companies you want to talk to and we approach the owners and set up the introductions. After that the conversation is between you and the owner. We don’t negotiate for either side.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="w">
        <div className="how-grid ruled">
          <h2 id="how-title" className="t-h2">How it works</h2>
          <ol className="steps">
            {STEPS.map(s => (
              <li key={s.lead}>
                <p><strong>{s.lead}</strong> {s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
