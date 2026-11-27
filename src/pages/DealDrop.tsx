import { usePageTitle } from '@/hooks/usePageTitle';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CAL_URL, CTA_LABEL } from '@/lib/site';

const READY = [
  'Sector and the services you want',
  'Geography',
  'Revenue or EBITDA range',
  'Ownership you’re open to',
  'Deal type, such as an add-on or a first acquisition',
];

export default function DealDrop() {
  usePageTitle(CTA_LABEL);
  const dark = useMediaQuery('(prefers-color-scheme: dark)');
  const src = `${CAL_URL}?${new URLSearchParams({ embed: 'true', layout: 'month_view', theme: dark ? 'dark' : 'light' })}`;

  return (
    <div className="w">
      <header className="page-head">
        <h1 className="t-display">{CTA_LABEL}</h1>
        <p className="t-lead">
          Book a 30-minute call and share your buy box in the booking form. We’ll send three companies that fit before
          we speak.
        </p>
      </header>

      <div className="book-grid">
        <aside className="book-aside" aria-labelledby="ready-title">
          <div style={{ display: 'grid', gap: 'var(--s3)' }}>
            <h2 id="ready-title" className="t-h3">Have this ready</h2>
            <ul className="book-list">
              {READY.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <p className="t-small">The call and the deal drop are free.</p>
        </aside>

        <div style={{ display: 'grid', gap: 'var(--s3)' }}>
          <iframe key={src} src={src} className="cal-frame" title="Book a call with Emir One" allow="payment" />
          <p className="t-small">
            Calendar not loading?{' '}
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="t-link">Book on Cal.com <span aria-hidden="true">›</span></a>
          </p>
        </div>
      </div>
    </div>
  );
}
