import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { CTA_HREF, CTA_LABEL } from '@/lib/site';

const LINKS = [
  { to: '/#how', label: 'How it works' },
  { to: '/#sample', label: 'Sample' },
  { to: '/about', label: 'About' },
];

function NavLinks() {
  return (
    <>
      {LINKS.map(l =>
        l.to.startsWith('/#') ? (
          <Link key={l.to} to={l.to} className="nav-link">{l.label}</Link>
        ) : (
          <NavLink key={l.to} to={l.to} className="nav-link">{l.label}</NavLink>
        )
      )}
    </>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on any navigation, including same-page anchors.
  useEffect(() => { setOpen(false); }, [location.key]);

  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuBtn.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="w nav-inner">
        <Link to="/" className="nav-logo" aria-label="Emir One home">
          <Logo />
        </Link>

        <nav className="nav-links" aria-label="Main">
          <NavLinks />
          <Link to={CTA_HREF} className="btn btn-primary btn-sm">{CTA_LABEL}</Link>
        </nav>

        <button
          ref={menuBtn}
          type="button"
          className="nav-menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(o => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="mobile-menu" className="nav-drawer" data-open={open}>
        <div className="w">
          <nav aria-label="Mobile">
            <NavLinks />
            <Link to={CTA_HREF} className="btn btn-primary">{CTA_LABEL}</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
