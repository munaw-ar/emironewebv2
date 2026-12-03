import { sampleBuyBox, sampleBuyer, sampleCompanies } from '@/data/sampleDealDrop';

/** The illustrative deal drop, set as a printed sheet on the page. */
export default function SampleDealDrop() {
  return (
    <section id="sample" className="sample" aria-labelledby="sample-title">
      <div className="w">
        <h2 id="sample-title" className="sr-only">A sample deal drop</h2>
        <article className="sheet" aria-label="Illustrative deal drop">
          <header className="sheet-head">
            <div>
              <p className="sheet-title">Deal drop</p>
              <p className="sheet-for">{sampleBuyer}</p>
            </div>
            <p className="sheet-flag">Illustrative example</p>
          </header>

          <dl className="sheet-buybox" aria-label="Buy box">
            {sampleBuyBox.map(f => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <table className="sheet-table">
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Location</th>
                <th scope="col">Staff</th>
                <th scope="col">Revenue (est.)</th>
                <th scope="col">Ownership</th>
              </tr>
            </thead>
            {sampleCompanies.map(c => (
              <tbody key={c.codename}>
                <tr>
                  <th scope="row">
                    <span className="co-name">{c.codename}</span>
                    <span className="co-desc">{c.description}</span>
                  </th>
                  <td data-label="Location">{c.location}</td>
                  <td data-label="Staff">{c.staff}</td>
                  <td data-label="Revenue (est.)">{c.revenue}</td>
                  <td data-label="Ownership">{c.ownership}</td>
                </tr>
                <tr className="co-fit">
                  <td colSpan={5}>
                    <span>Why it fits</span> {c.fit}
                  </td>
                </tr>
              </tbody>
            ))}
          </table>
        </article>
        <p className="sample-note">
          The buyer and all three companies above are made up to show the format. A real deal drop names real
          companies that fit your buy box.
        </p>
      </div>
    </section>
  );
}
