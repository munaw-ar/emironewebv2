import { sampleBuyBox, sampleBuyer, sampleCompanies } from '@/data/sampleDealDrop';

export default function SampleDealDrop() {
  return (
    <section id="sample" className="section section-alt" aria-labelledby="sample-title">
      <div className="w">
        <div className="section-head">
          <h2 id="sample-title" className="t-h2 reveal">What’s in a deal drop</h2>
          <p className="t-lead reveal">Three companies, each with enough detail to decide whether you want an introduction.</p>
        </div>

        <article className="sheet reveal" aria-label="Illustrative deal drop">
          <header className="sheet-head">
            <div>
              <h3 className="t-h3">Deal drop</h3>
              <p className="t-small">{sampleBuyer}</p>
            </div>
            <span className="tag">Illustrative example</span>
          </header>

          <dl className="sheet-buybox" aria-label="Buy box">
            {sampleBuyBox.map(f => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          {sampleCompanies.map(c => (
            <section key={c.codename} className="co" aria-label={c.codename}>
              <div className="co-top">
                <h4 className="t-h3">{c.codename}</h4>
                <p className="t-body">{c.description}</p>
              </div>
              <dl className="co-facts">
                <div><dt>Location</dt><dd>{c.location}</dd></div>
                <div><dt>Staff</dt><dd>{c.staff}</dd></div>
                <div><dt>Revenue (est.)</dt><dd>{c.revenue}</dd></div>
                <div><dt>Ownership</dt><dd>{c.ownership}</dd></div>
              </dl>
              <div className="co-fit">
                <span className="t-label">Why it fits</span>
                <p>{c.fit}</p>
              </div>
            </section>
          ))}
        </article>

        <p className="t-small sheet-note">
          The buyer and all three companies above are made up. A real deal drop names real companies that fit your buy box.
        </p>
      </div>
    </section>
  );
}
