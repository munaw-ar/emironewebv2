import { Link } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');

  return (
    <div className="w" style={{ paddingBottom: 'var(--section-y)' }}>
      <header className="page-head">
        <h1 className="t-display">Page not found</h1>
        <p className="t-lead">This page doesn’t exist, or it moved when the site changed.</p>
      </header>
      <Link to="/" className="btn btn-primary">Go to the homepage</Link>
    </div>
  );
}
