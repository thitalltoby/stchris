import Link from 'next/link';
import { getT } from '@/server/lang';
import { getDivisions } from '@/server/site-content';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { Pic } from '@/components/site/Pic';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/divisions', { title: 'Our divisions', description: 'Building materials, bathroom and kitchen solutions, interior finishing, procurement and sourcing, importation and distribution, and strategic partnerships: the six business areas of St. Chris Global.' });

export default async function DivisionsPage() {
  const [t, divisions] = await Promise.all([getT(), getDivisions()]);
  return (
    <div className="np">
      <PageHead eyebrow={t('nav_divisions', 'Divisions')} title={`${divisions.length === 6 ? 'Six' : divisions.length} areas of business, each with its own range and enquiry route.`} />
      <section style={{ paddingTop: 30 }}>
        <div className="w">
          {divisions.map((d, i) => (
            <div key={d.id} id={d.slug} className="two" style={{ marginBottom: 22, alignItems: 'stretch', scrollMarginTop: 100 }}>
              <div className="fig" style={{ order: i % 2 ? 2 : 1, aspectRatio: '4/3' }}><Pic k={d.imageKey} alt={d.name} sizes="(min-width: 960px) 50vw, 100vw" priority={i === 0} /></div>
              <div className="box" style={{ order: i % 2 ? 1 : 2, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <h2 style={{ fontSize: 26, margin: '8px 0' }}>{d.name}</h2>
                <p>{d.summary}</p>
                <div className="row" style={{ marginTop: 22 }}>
                  <Link className="btn k s" href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
                  <Link className="btn g s" href={`/divisions/${d.slug}`}>More about this division<span className="sr"> ({d.name})</span></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
