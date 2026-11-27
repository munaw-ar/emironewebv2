import { useEffect } from 'react';

const BASE = 'Emir One';

/** Sets the document title for a page. Pass nothing for the home title. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Off-market add-ons for IT MSP platforms`;
  }, [title]);
}
