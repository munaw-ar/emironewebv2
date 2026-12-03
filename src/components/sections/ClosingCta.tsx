import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

export default function ClosingCta() {
  return (
    <section className="section" aria-labelledby="start-title">
      <div className="w close">
        <figure className="note">
          <blockquote>
            <p>
              “I do the research and make the introductions myself. I work from Dhaka on US hours, so I’m around
              during your working day.”
            </p>
          </blockquote>
          <figcaption>Munawar Anjum Tanjim, founder</figcaption>
          <Link to="/about" className="t-link note-link">Read the full note</Link>
        </figure>

        <div className="close-cta">
          <h2 id="start-title" className="t-h2">Start with three companies</h2>
          <p className="t-body">
            Book a 30-minute call and share your buy box. Your free deal drop arrives before we speak.
          </p>
          <div className="actions">
            <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
