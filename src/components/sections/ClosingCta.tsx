import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

export default function ClosingCta() {
  return (
    <section className="section" aria-labelledby="start-title">
      <div className="w">
        <div className="close ruled">
          <h2 id="start-title" className="t-h2">Start with three companies</h2>
          <div className="close-body">
            <p className="t-body">
              Book a 30-minute call and share your buy box. Your free deal drop arrives before we speak. You’ll talk
              to the founder, Munawar Anjum Tanjim, who works from Dhaka on US hours.
            </p>
            <div className="hero-actions">
              <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
              <Link to="/about" className="t-link">Read the founder’s note</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
