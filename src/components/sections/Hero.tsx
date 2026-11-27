import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';
import { sampleBuyer, sampleCompanies } from '@/data/sampleDealDrop';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="w">
        <h1 id="hero-title" className="t-display hero-title">Off-market add-ons for IT MSP platforms.</h1>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="t-lead">
              We research IT MSPs that fit your buy box and aren’t being marketed, then introduce you to the owners.
            </p>
            <div className="hero-actions">
              <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
              <a href="#sample" className="btn btn-quiet">See a sample<span aria-hidden="true">›</span></a>
            </div>
          </div>

          <a href="#sample" className="drop-card reveal" aria-label="Illustrative deal drop preview. Go to the full sample.">
            <div className="drop-card-head">
              <div>
                <p className="t-h3">Deal drop</p>
                <p className="t-small">{sampleBuyer}</p>
              </div>
              <span className="tag">Illustrative example</span>
            </div>
            <ul className="drop-card-list">
              {sampleCompanies.map(c => (
                <li key={c.codename}>
                  <span className="drop-card-name">{c.codename}</span>
                  <span className="t-small drop-card-loc">{c.location}</span>
                  <span className="t-small drop-card-desc">{c.short}</span>
                </li>
              ))}
            </ul>
            <p className="drop-card-foot">See what each entry covers <span aria-hidden="true">›</span></p>
          </a>
        </div>
      </div>
    </section>
  );
}
