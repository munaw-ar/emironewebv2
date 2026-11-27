import { wavePaths } from '@/data/wavePaths';

/** The existing EMIR / one wave wordmark, colored through theme tokens. */
export default function Logo() {
  return (
    <svg viewBox="0 0 280 95" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Emir One">
      <g fill="none" stroke="var(--accent)" strokeWidth="0.65" strokeLinecap="round" opacity="0.5">
        {wavePaths.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <line x1="14" y1="49" x2="182" y2="49" stroke="var(--ink)" strokeWidth="0.85" />
      <text
        x="170"
        y="68"
        fontFamily="'Archivo Variable', Archivo, 'Helvetica Neue', Arial, sans-serif"
        fontStyle="italic"
        fontSize="34"
        fontWeight="500"
        fill="var(--ink)"
      >
        one
      </text>
      <text
        x="14"
        y="38"
        fontFamily="'Archivo Variable', Archivo, 'Helvetica Neue', Arial, sans-serif"
        fontSize="36"
        fontWeight="400"
        letterSpacing="10"
        fill="var(--ink)"
      >
        EMIR
      </text>
    </svg>
  );
}
