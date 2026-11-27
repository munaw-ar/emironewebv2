/**
 * The illustrative deal drop shown on the home page.
 *
 * Everything here is fictional: the buyer, the three companies (project
 * codenames, not company names) and every figure. The UI labels it as an
 * illustrative example in two places. Never replace these with real
 * companies.
 */
export interface SampleCompany {
  codename: string;
  /** Short version for the hero preview card. */
  short: string;
  description: string;
  location: string;
  staff: string;
  revenue: string;
  ownership: string;
  fit: string;
}

export const sampleBuyer = 'Prepared for an MSP platform based in Atlanta';

export const sampleBuyBox: { label: string; value: string }[] = [
  { label: 'Sector', value: 'Managed IT services' },
  { label: 'Geography', value: 'US Southeast' },
  { label: 'Revenue', value: '$5-15M' },
  { label: 'Ownership', value: 'Founder or family owned' },
  { label: 'Deal type', value: 'Add-on' },
];

export const sampleCompanies: SampleCompany[] = [
  {
    codename: 'Project Alder',
    short: 'Managed IT for dental and medical groups',
    description: 'Managed IT and security for multi-location dental and medical practices.',
    location: 'Charlotte, NC',
    staff: 'About 45',
    revenue: '$9-11M',
    ownership: 'Founder-owned since 2004',
    fit: 'Adds a healthcare vertical and a team in Charlotte, where the platform has no clients yet.',
  },
  {
    codename: 'Project Birch',
    short: 'Co-managed IT for community banks',
    description: 'Co-managed IT and compliance support for community banks and credit unions.',
    location: 'Nashville, TN',
    staff: 'About 30',
    revenue: '$6-8M',
    ownership: 'Two founding partners',
    fit: 'Financial services clients with strict compliance needs, a segment the platform doesn’t serve today.',
  },
  {
    codename: 'Project Cedar',
    short: 'Managed IT and voice for manufacturers',
    description: 'Managed IT, networking and voice services for manufacturers and distributors.',
    location: 'Greenville, SC',
    staff: 'About 60',
    revenue: '$12-14M',
    ownership: 'Family-owned, second generation',
    fit: 'The largest of the three. Brings its own help desk team and a client base across Upstate South Carolina.',
  },
];
