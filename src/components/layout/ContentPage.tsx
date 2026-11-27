import type { ReactNode } from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';

export type ContentBlock =
  | { kind: 'p' | 'h3'; text: string }
  | { kind: 'ul'; items: string[] };

export interface ContentSection {
  heading: string;
  blocks: ContentBlock[];
}

interface ContentPageProps {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: ContentSection[];
}

const EMAIL = /([a-z]+@emirone\.com)/g;

/** Turns any emirone.com address in a string into a mailto link. */
function withLinks(text: string): ReactNode[] {
  return text.split(EMAIL).map((part, i) =>
    i % 2 === 1 ? <a key={i} href={`mailto:${part}`}>{part}</a> : part
  );
}

function Block({ block }: { block: ContentBlock }) {
  if (block.kind === 'ul') {
    return <ul>{block.items.map(item => <li key={item}>{withLinks(item)}</li>)}</ul>;
  }
  if (block.kind === 'h3') return <h3>{block.text}</h3>;
  return <p>{withLinks(block.text)}</p>;
}

/** Plain, readable layout for the legal pages. */
export default function ContentPage({ title, lastUpdated, intro, sections }: ContentPageProps) {
  usePageTitle(title);

  return (
    <div className="w">
      <header className="page-head">
        <h1 className="t-display">{title}</h1>
        <p className="t-small">Last updated {lastUpdated}</p>
        <p className="t-lead">{intro}</p>
      </header>
      <div className="legal">
        {sections.map(s => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.blocks.map((b, i) => <Block key={i} block={b} />)}
          </section>
        ))}
      </div>
    </div>
  );
}
