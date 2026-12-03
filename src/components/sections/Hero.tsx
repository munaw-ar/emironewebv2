import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="w">
        <h1 id="hero-title" className="t-display">
          <em>Off-market</em> add-ons for IT&nbsp;MSP platforms
        </h1>
        <div className="hero-sub">
          <p className="t-lead">
            We find IT MSPs that fit your buy box and aren’t being marketed, then introduce you to the owners. It
            starts with three companies, free.
          </p>
          <div className="actions">
            <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
            <a href="#sample" className="t-link">See a sample</a>
          </div>
        </div>
      </div>
    </section>
  );
}
