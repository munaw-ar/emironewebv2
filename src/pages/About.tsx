import { Link } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

export default function About() {
  usePageTitle('About');

  return (
    <div className="w">
      <header className="page-head">
        <h1 className="t-display">About Emir&nbsp;One</h1>
      </header>

      <div className="prose" style={{ paddingBottom: 'var(--section-y)' }}>
        <p className="reveal">
          I’m Munawar Anjum Tanjim, and I founded Emir One. I studied at UNSW. I work from Dhaka on US hours, so I’m
          available during your working day.
        </p>
        <p className="reveal">
          Emir One finds IT managed service providers that fit a buyer’s criteria and aren’t on the market, then
          introduces the buyer to the owners. Most of the work is for PE-backed MSP platforms buying add-ons. We also
          work with independent sponsors, search funds, family offices and lower-middle-market firms buying MSPs.
        </p>
        <p className="reveal">
          Every relationship starts with a free deal drop: three real companies that fit your buy box. You can judge
          the research before you pay anything. If it’s useful, the monthly service keeps new targets and owner
          introductions coming for a flat fee, with no success fees.
        </p>
        <p className="reveal">
          Emir One isn’t a broker, a banker or an M&amp;A advisor, and it doesn’t represent buyers or sellers in a
          transaction. I do the research and make the introduction. The deal is yours to run.
        </p>
        <p className="sign reveal">
          Munawar Anjum Tanjim
          <span>Founder, Emir&nbsp;One</span>
        </p>
        <div className="reveal" style={{ marginTop: 'var(--s4)' }}>
          <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
        </div>
      </div>
    </div>
  );
}
