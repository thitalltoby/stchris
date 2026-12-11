import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getT } from '@/server/lang';
import { getCategories } from '@/server/catalogue';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { Toolkit } from '@/components/site/Toolkit';
import { TOOLS } from '@/content/toolkit';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ tool?: string[] }> }) {
  const slug = (await params).tool?.[0];
  const tool = TOOLS.find((x) => x[0] === slug);
  return pageMetadata(tool ? `/toolkit/${slug}` : '/toolkit', {
    title: tool ? `${tool[2]} · Toolkit` : 'Free toolkit',
    description: 'Free planning tools from St. Chris Global: water tank sizing, tile estimator, Build Smart quiz, project planner, style finder and Tile Match.',
  });
}

export default async function ToolkitPage({ params }: { params: Promise<{ tool?: string[] }> }) {
  const segs = (await params).tool ?? [];
  if (segs.length > 1 || (segs[0] && !TOOLS.some((x) => x[0] === segs[0]))) notFound();
  const current = segs[0] ?? 'tank';
  const [t, cats] = await Promise.all([getT(), getCategories()]);
  return (
    <div className="np">
      <PageHead eyebrow={t('tk_e', 'Free toolkit')} title={t('tk_h2', 'Plan smarter. Earn as you learn.')}
        lead={t('tk_lead2', 'Practical tools for your next job. Every tool earns points toward your Builder level, and a daily visit keeps your streak alive.')}>
        <nav className="tabs" aria-label="Tools">
          {TOOLS.map(([slug, key, label]) => (
            <Link key={slug} className="tab" href={`/toolkit/${slug}`} scroll={false} aria-current={slug === current ? 'page' : undefined}>{key ? t(key, label) : label}</Link>
          ))}
        </nav>
      </PageHead>
      <section style={{ padding: '10px 0 90px' }}>
        <div className="w">
          <Toolkit key={current} tool={current} categories={Object.fromEntries(cats.map((c) => [c.slug, c.name]))} />
        </div>
      </section>
    </div>
  );
}
