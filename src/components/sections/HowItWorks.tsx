const STEPS = [
  {
    title: 'You set the buy box.',
    body: "Tell us the sector, geography, size range, ownership and deal type you want. If you run a platform, tell us what the add-on should bring, such as a new region or a service line.",
  },
  {
    title: 'We send deal drops.',
    body: "Each deal drop is three companies that fit, with the research you need to decide whether to pursue them. Your first one is free. On the monthly service, new drops keep coming.",
  },
  {
    title: 'We introduce you to owners.',
    body: "Pick the companies you want to talk to, and we approach the owners and set up the introductions. From there the conversation is between you and the owner. We don’t negotiate for or represent either side.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="w">
        <div className="section-head">
          <h2 id="how-title" className="t-h2 reveal">How it works</h2>
        </div>
        <ol className="steps">
          {STEPS.map(s => (
            <li key={s.title} className="step reveal">
              <h3 className="t-h3">{s.title}</h3>
              <p className="t-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
