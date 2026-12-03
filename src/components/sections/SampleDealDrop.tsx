import { sampleBuyBox, sampleBuyer, sampleCompanies } from '@/data/sampleDealDrop';

export default function SampleDealDrop() {
  return (
    <section id="sample" className="section" aria-labelledby="sample-title">
      <div className="w">
        <header className="section-head">
          <h2 id="sample-title" className="t-h2">A sample deal drop</h2>
          <p className="t-body">
            <strong>Illustrative.</strong> The buyer and all three companies below are made up to show the format. A
            real deal drop names real companies that fit your buy box.
          </p>
        </header>

        <article className="doc" aria-label="Illustrative deal drop">
          <header className="doc-head">
            <p className="doc-title">Deal drop</p>
            <p className="t-small">{sampleBuyer}</p>
            <dl className="doc-buybox" aria-label="Buy box">
              {sampleBuyBox.map(f => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <table className="doc-table">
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
                    <span className="doc-name">{c.codename}</span>
                    <span className="doc-desc">{c.description}</span>
                  </th>
                  <td data-label="Location">{c.location}</td>
                  <td data-label="Staff">{c.staff}</td>
                  <td data-label="Revenue (est.)">{c.revenue}</td>
                  <td data-label="Ownership">{c.ownership}</td>
                </tr>
                <tr className="doc-fit">
                  <td colSpan={5}>
                    <span>Why it fits</span> {c.fit}
                  </td>
                </tr>
              </tbody>
            ))}
          </table>
        </article>
      </div>
    </section>
  );
}
