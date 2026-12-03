import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

const FACTS = [
  { label: 'First step', value: 'A free deal drop: three real companies that fit your sector, geography, size and ownership criteria.' },
  { label: 'After that', value: 'A steady flow of researched targets and introductions to their owners.' },
  { label: 'Fee', value: 'One flat monthly fee. No success fees. We’ll go through the details on a call.' },
  { label: 'Who it’s for', value: 'PE-backed IT MSP platforms, plus independent sponsors, search funds, family offices and lower-middle-market PE firms buying IT MSPs.' },
  { label: 'What we aren’t', value: 'A broker, a banker or an M&A advisor. We don’t represent buyers or sellers, and we don’t raise capital.' },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="w hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="t-display">Off-market add-ons for IT&nbsp;MSP platforms</h1>
          <p className="t-lead">
            We research IT MSPs that fit your buy box and aren’t being marketed, then introduce you to the owners.
          </p>
          <div className="hero-actions">
            <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
            <a href="#sample" className="t-link">See a sample deal drop</a>
          </div>
        </div>

        <dl className="facts" aria-label="Emir One at a glance">
          {FACTS.map(f => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
