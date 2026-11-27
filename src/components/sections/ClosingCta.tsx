import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

export default function ClosingCta() {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="w cta-band">
        <div style={{ display: 'grid', gap: 'var(--s3)' }}>
          <h2 id="cta-title" className="t-h2 reveal">Start with three companies.</h2>
          <p className="t-lead reveal">Book a 30-minute call and share your buy box. Your free deal drop arrives before we speak.</p>
        </div>
        <Link to={CTA_HREF} className="btn btn-primary reveal">{CTA_LABEL}</Link>
      </div>
    </section>
  );
}
