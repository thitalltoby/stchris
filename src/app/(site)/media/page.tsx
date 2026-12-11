import Link from 'next/link';
import { getVideos } from '@/server/videos';
import { getSiteCompany } from '@/server/site-company';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { VideoCard } from '@/components/site/VideoCard';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/media', { title: 'Watch', description: 'Short videos from St. Chris Global on YouTube and Instagram, playable on the site.' });

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const [{ p }, all, co] = await Promise.all([searchParams, getVideos(), getSiteCompany()]);
  const tab = p === 'yt' || p === 'ig' ? p : 'all';
  const list = all.filter((v) => tab === 'all' || v.platform === tab);
  return (
    <div className="np">
      <PageHead eyebrow="Social media and videos" title="Watch St. Chris in action." lead="Short videos from our YouTube and Instagram pages, playable right here. Watch two to earn the Video Fan badge.">
        {co.instagram && <div className="row" style={{ marginTop: 22 }}><a className="btn k s" href={co.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</a></div>}
      </PageHead>
      <section style={{ paddingTop: 30 }}>
        <div className="w">
          <nav className="tabs" style={{ marginTop: 0 }} aria-label="Video source">
            {([['all', 'All'], ['yt', 'YouTube'], ['ig', 'Instagram']] as const).map(([k, l]) => <Link key={k} className="tab" scroll={false} href={k === 'all' ? '/media' : `/media?p=${k}`} aria-current={tab === k ? 'page' : undefined}>{l}</Link>)}
          </nav>
          {list.length > 0 ? <div className="vgrid">{list.map((v) => <VideoCard key={v.id} v={v} />)}</div> : <p className="note">Videos appear here as they are published.</p>}
          <p className="note" style={{ maxWidth: 640 }}>Videos load from YouTube and Instagram when you press play, so those services may set their own cookies. If a video does not load, use the Open link under it. For press releases, interviews and speaking engagements, see the <Link href="/media-centre">media centre</Link>.</p>
        </div>
      </section>
    </div>
  );
}
