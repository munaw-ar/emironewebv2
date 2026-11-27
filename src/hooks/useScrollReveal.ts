import { useEffect } from 'react';

/**
 * Fades `.reveal` elements in as they enter the viewport (once each).
 *
 * Content is visible by default: the hiding styles only apply under
 * `html.js-reveal`, which this hook adds when motion is allowed. Elements
 * already on screen at mount are revealed immediately, and a
 * MutationObserver picks up anything that mounts later.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    root.classList.add('js-reveal');

    const reveal = (el: Element) => el.classList.add('is-visible');
    const io = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            reveal(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        const { top, bottom } = el.getBoundingClientRect();
        if (top < window.innerHeight && bottom > 0) reveal(el);
        else io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
