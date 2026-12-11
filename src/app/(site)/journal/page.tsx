import Link from 'next/link';
import { getT } from '@/server/lang';
import { getJournalCategories, listPublished } from '@/server/journal';
import { getSiteCompany } from '@/server/site-company';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { JournalCard } from '@/components/site/JournalCard';

export const dynamic = 'force-dynamic';
const PER = 12;
export const generateMetadata = () => pageMetadata('/journal', { title: 'Journal', description: 'Practical guides from the St. Chris Materials Desk, and notes on building, enterprise and partnership.' });

const href = (p: { c?: string; q?: string; page?: number }) => {
  const s = new URLSearchParams();
  if (p.c) s.set('c', p.c);
  if (p.q) s.set('q', p.q);
  if (p.page && p.page > 1) s.set('page', String(p.page));
  const q = s.toString();
  return q ? `/journal?${q}` : '/journal';
};

export default async function JournalPage({ searchParams }: { searchParams: Promise<{ c?: string; q?: string; tag?: string; page?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const q = sp.q?.trim().slice(0, 100) || undefined;
  const [t, cats, co] = await Promise.all([getT(), getJournalCategories(), getSiteCompany()]);
  const cat = cats.find((c) => c.slug === sp.c);
  const { items, total } = await listPublished({ category: cat?.slug, q, tag: sp.tag, take: PER, skip: (page - 1) * PER });
  const pages = Math.max(1, Math.ceil(total / PER));
  return (
    <div className="np">
      <PageHead eyebrow={t('nav_journal', 'Journal and media')} title={t('jn_h', 'Ideas on building, enterprise and partnership.')}
        lead={t('jn_lead', `Practical guides from the Materials Desk, and company notes as they are published. ${cats.length === 8 ? 'Eight' : cats.length} categories, one place.`)}>
        <form action="/journal" role="search">
          {cat && <input type="hidden" name="c" value={cat.slug} />}
          <label className="sr" htmlFor="jn_s">Search the journal</label>
          <input className="fsearch" id="jn_s" name="q" type="search" defaultValue={q} placeholder={t('jn_search', 'Search the journal')} />
        </form>
        <nav className="tabs" style={{ marginBottom: 0 }} aria-label="Journal categories">
          <Link className="tab" href={href({ q })} aria-current={!cat ? 'page' : undefined}>All</Link>
          {cats.map((c) => <Link key={c.id} className="tab" href={href({ c: c.slug, q })} aria-current={cat?.id === c.id ? 'page' : undefined}>{c.name}</Link>)}
        </nav>
      </PageHead>
      <section style={{ paddingTop: 20 }}>
        <div className="w">
          {items.length > 0
            ? <div className="cards">{items.map((a) => <JournalCard key={a.id} a={a} />)}</div>
            : <p className="note" role="status">{cat && !q ? 'Articles appear here as they are published.' : 'No matching articles.'}</p>}
          {pages > 1 && (
            <div className="row" style={{ marginTop: 30 }}>
              {page > 1 && <Link className="btn g s" href={href({ c: cat?.slug, q, page: page - 1 })}>Newer articles</Link>}
              {page < pages && <Link className="btn g s" href={href({ c: cat?.slug, q, page: page + 1 })}>Older articles</Link>}
            </div>
          )}
          {co.instagram && (
            <div className="box" style={{ marginTop: 40 }}>
              <h2 className="h3">{t('jn_follow', 'Follow St. Chris')}</h2>
              <div className="row" style={{ marginTop: 16 }}><a className="btn g s" style={{ background: 'var(--wh)' }} href={co.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
