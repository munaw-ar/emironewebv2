import { Link } from 'react-router-dom';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="w">
        <div className="footer-top">
          <p className="t-small" style={{ color: 'var(--ink)', fontWeight: 600 }}>
            Emir One
            <span style={{ display: 'block', fontWeight: 400, color: 'var(--mid)' }}>
              Off-market add-ons for IT MSP platforms.
            </span>
          </p>
          <nav className="footer-links" aria-label="Footer">
            <Link to="/#how">How it works</Link>
            <Link to="/about">About</Link>
            <Link to={CTA_HREF}>{CTA_LABEL}</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-of-service">Terms</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="t-small">Emir One is based in Dhaka, Bangladesh, and works US hours.</p>
          <p className="t-small">© {new Date().getFullYear()} Emir One</p>
        </div>
      </div>
    </footer>
  );
}
