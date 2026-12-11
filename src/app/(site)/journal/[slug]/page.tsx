import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getT } from '@/server/lang';
import { getPublishedBySlug, getRelated, recordView } from '@/server/journal';
import { renderMarkdown } from '@/server/markdown';
import { pageMetadata, imagePath } from '@/server/seo';
import { env } from '@/server/env';
import { fmtDate } from '@/lib/format';
import { JsonLd } from '@/components/JsonLd';
import { VideoEmbed } from '@/components/ArticleView';
import { Pic } from '@/components/site/Pic';
import { JournalCard } from '@/components/site/JournalCard';
import { ReadAward } from '@/components/site/Earn';
import { GEEPEE } from '@/content/geepee';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getPublishedBySlug((await params).slug);
  if (!a) return {};
  return pageMetadata(`/journal/${a.slug}`, { title: a.seoTitle || a.title, description: a.seoDescription || a.excerpt, image: a.featuredImageKey, type: 'article', publishedTime: a.publishedAt, authors: [a.author.name], tags: a.tags as string[] });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  // The GeePee partnership feature has its own page
  if (slug === GEEPEE.storySlug) redirect(GEEPEE.story);
  const a = await getPublishedBySlug(slug);
  if (!a) notFound();
  const [t, related] = await Promise.all([getT(), getRelated(a.id, a.categoryId)]);
  await recordView(a.id);
  const img = imagePath(a.featuredImageKey);
  return (
    <div className="np">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.seoDescription || a.excerpt, datePublished: a.publishedAt?.toISOString(), dateModified: a.updatedAt.toISOString(), author: { '@type': 'Person', name: a.author.name }, publisher: { '@type': 'Organization', name: 'St. Chris Global Limited' }, ...(img ? { image: `${env.APP_URL}${img}` } : {}), mainEntityOfPage: `${env.APP_URL}/journal/${a.slug}` }} />
      <ReadAward slug={a.slug} />
      <section style={{ paddingTop: 60 }}>
        <div className="w">
          <article className="art">
            <Link className="btn g s back" href="/journal">{t('nav_journal', 'Journal')}</Link>
            <Link className="cat-t" href={`/journal?c=${a.category.slug}`}>{a.category.name}</Link>
            <h1>{a.title}</h1>
            {a.subtitle && <p className="lead" style={{ marginBottom: 14 }}>{a.subtitle}</p>}
            <p className="meta">{a.tags && (a.tags as string[]).includes('materials-desk') ? 'The Materials Desk' : a.author.name}, {fmtDate(a.publishedAt)} · {a.readingMinutes} min read</p>
            {a.featuredImageKey && <div className="band" style={{ aspectRatio: '16/9', marginBottom: 26 }}><Pic k={a.featuredImageKey} alt={a.featuredImageAlt ?? undefined} sizes="(min-width: 800px) 760px, 100vw" priority /></div>}
            {a.videoUrl && <div style={{ marginBottom: 26 }}><VideoEmbed url={a.videoUrl} title={a.title} /></div>}
            <div className="body" dangerouslySetInnerHTML={{ __html: renderMarkdown(a.body) }} />
            <div className="row" style={{ marginTop: 30 }}>
              <Link className="btn o" href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
              <Link className="btn g" href="/toolkit">{t('nav_toolkit', 'Toolkit')}</Link>
            </div>
          </article>
          {related.length > 0 && (
            <>
              <h2 style={{ fontSize: 28, margin: '60px 0 24px' }}>More in {a.category.name}</h2>
              <div className="cards">{related.map((r) => <JournalCard key={r.id} a={r} />)}</div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
