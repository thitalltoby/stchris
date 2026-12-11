import Link from 'next/link';
import { ScIcon } from './ScIcon';

/** A journal article in the card grid */
export function JournalCard({ a }: { a: { slug: string; title: string; excerpt: string; category: { name: string } } }) {
  return (
    <Link className="card jc" href={`/journal/${a.slug}`}>
      <span className="cat-t">{a.category.name}</span>
      <h2>{a.title}</h2>
      <p>{a.excerpt}</p>
      <span className="more">Read <ScIcon name="arrow" size={18} /></span>
    </Link>
  );
}
