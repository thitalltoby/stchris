import Link from 'next/link';
import { getT } from '@/server/lang';
import { getCategories } from '@/server/catalogue';
import { getListView } from '@/server/project-list';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { Pic } from '@/components/site/Pic';
import { CATEGORY_ICON } from '@/components/site/ScIcon';
import { CatalogueGrid, type CatItem } from '@/components/site/CatalogueGrid';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/catalogue', { title: 'Catalogue', description: 'Building materials, water storage, plumbing, bathroom and kitchen solutions, tiles and interior finishing from St. Chris Global. Prices confirmed in your quotation.' });

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

export default async function CataloguePage() {
  const [t, cats, list] = await Promise.all([getT(), getCategories(), getListView()]);
  const items: CatItem[] = cats.map((c) => ({
    id: c.id, name: c.name, summary: c.summary, icon: CATEGORY_ICON[c.slug] ?? 'tile',
    pic: c.imageKey ? <Pic k={c.imageKey} alt={c.name} sizes="(min-width: 960px) 360px, (min-width: 600px) 50vw, 100vw" /> : null,
  }));
  const count = WORDS[cats.length] ?? String(cats.length);
  return (
    <div className="np">
      <PageHead eyebrow={t('nav_catalogue', 'Catalogue')} title={cats.length === 11 ? t('cat_h', 'Eleven categories. Prices confirmed in your quotation.') : `${count} categories. Prices confirmed in your quotation.`}
        lead={t('cat_lead', 'Price and availability depend on quantity, size, brand and delivery, so we quote them in writing. Add categories to your project list, then request a quotation.')} />
      <section style={{ paddingTop: 40 }}>
        <div className="w">
          <div className="band" style={{ margin: '0 0 30px' }}><Pic k="rain-shower" alt="Shower" pos="50% 20%" sizes="(min-width: 1200px) 1144px, 100vw" priority /></div>
          <CatalogueGrid items={items} lines={list.lines} />
          <p className="note" style={{ marginTop: 30 }}>Looking for a specific product or size? <Link href="/search">Search the catalogue</Link>, or describe it on your <Link href="/quote">project list</Link> and we will source it.</p>
        </div>
      </section>
    </div>
  );
}
