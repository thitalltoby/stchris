import Link from 'next/link';
import { getT } from '@/server/lang';
import { getSetting } from '@/server/settings';
import { getCategories } from '@/server/catalogue';
import { getDivisions } from '@/server/site-content';
import { listPublished } from '@/server/journal';
import { getVideos } from '@/server/videos';
import { pageMetadata } from '@/server/seo';
import { Pic } from '@/components/site/Pic';
import { ScIcon } from '@/components/site/ScIcon';
import { VideoCard } from '@/components/site/VideoCard';
import { JournalCard } from '@/components/site/JournalCard';

export const dynamic = 'force-dynamic';

export const generateMetadata = () => pageMetadata('/', {
  title: 'St. Chris Global Limited',
  description: 'Building materials, bath and kitchen, interiors, sourcing and distribution in Lagos. Major distributor and strategic partner of GeePee Water Tanks.',
});

const TOOLS: [slug: string, key: string, en: string, pKey: string, p: string, icon: string][] = [
  ['tank', 'tab_tank', 'Tank sizing', 'tank_p', 'Estimate how much storage your household or business needs.', 'drop'],
  ['tile', 'tab_tile', 'Tile estimator', 'tile_p', 'Count tiles for a floor, with an allowance for cuts and breakages.', 'tile'],
  ['quiz', 'tab_quiz', 'Quiz', 'qz_p', 'Five questions on building it right. Earn points for each correct answer.', 'quiz'],
  ['plan', 'tab_plan', 'Planner', 'plan_p', 'Choose a project and tick off the steps. Your progress is saved on this device.', 'list'],
];

export default async function Home() {
  const [t, facts, cats, divisions, journal, videos] = await Promise.all([getT(), getSetting('facts'), getCategories(), getDivisions(), listPublished({ take: 3 }), getVideos()]);
  const since = facts.find((f) => f.id === 'history-since')?.value.trim();

  return (
    <div className="np">
      <section className="hero">
        <div className="w">
          <div className="grid">
            <div>
              <span className="eyebrow">St. Chris Global Limited · Lagos, Nigeria</span>
              <h1 dangerouslySetInnerHTML={{ __html: t('hero_h1', 'The supply behind what <em>Lagos</em> builds.') }} />
              <p className="lead">{t('hero_lead', 'Building materials, bathroom and kitchen solutions, interior finishing, sourcing and distribution, led by Chris Iyoha. Plan your job with our free toolkit, then get a written quotation.')}</p>
              <div className="row">
                <Link className="btn o" href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
                <Link className="btn g" href="/toolkit">{t('btn_toolkit', 'Open the toolkit')}</Link>
              </div>
            </div>
            <div className="stack">
              <Pic k="showroom-bath-vanity" alt="Bathroom showroom" priority sizes="(min-width: 960px) 45vw, 100vw" />
              <span className="tag">{t('tag_group', 'Group profile')}</span>
              <p className="cap">{t('hero_cap', 'Supply, sourcing and distribution, with a platform arm taking shape.')}</p>
            </div>
          </div>
          <div className="facts">
            {since && <div className="fact"><b>{since}</b><span>{t('f1', 'Business history dates back to here, per public company records')}</span></div>}
            <div className="fact"><b>{divisions.length}</b><span>{t('f2', 'Areas of business, from materials to enterprise development')}</span></div>
            <div className="fact"><b>{cats.length}</b><span>{t('f3', 'Product categories across building, bath, kitchen and interiors')}</span></div>
            <div className="fact"><b>GeePee</b><span>{t('f4', "Major distributor and strategic partner of Africa's No. 1 water tank maker")}</span></div>
          </div>
          <div className="strip">
            <figure className="fig"><Pic k="site-workers-rebar" alt="Site workers fixing reinforcement" sizes="(min-width: 960px) 40vw, 100vw" /><figcaption>Building materials</figcaption></figure>
            <figure className="fig"><Pic k="bathroom-wood-slats" alt="Finished bathroom" sizes="(min-width: 960px) 30vw, 100vw" /><figcaption>Bath and kitchen</figcaption></figure>
            <figure className="fig"><Pic k="double-vanity-mirrors" alt="Vanity with basins and mirrors" sizes="(min-width: 960px) 30vw, 100vw" /><figcaption>Interiors</figcaption></figure>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 40 }}>
        <div className="w">
          <div className="sec-h">
            <div>
              <span className="eyebrow">{t('what_e', 'What we do')}</span>
              <h2 dangerouslySetInnerHTML={{ __html: t('what_h', 'Six areas of business.<br>One standard of supply.') }} />
            </div>
            <Link className="btn g" href="/divisions">{t('btn_alldiv', 'All divisions')}</Link>
          </div>
          <div className="cards">
            {divisions.map((d, i) => (
              <Link key={d.id} className="card" href={`/divisions#${d.slug}`}>
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{d.name}</h3>
                <p>{d.summary}</p>
                <span className="more"><ScIcon name="arrow" size={18} /><span className="sr">Read more about {d.name}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="sec-h">
            <div>
              <span className="eyebrow">{t('tk_e', 'Free toolkit')}</span>
              <h2>{t('tk_h', 'Plan it before you buy it.')}</h2>
              <p className="lead" style={{ marginTop: 16 }}>{t('tk_lead', 'Size a water tank, count your tiles, test your building knowledge and follow a checklist. Earn points and badges as you go, and come back daily to keep your streak.')}</p>
            </div>
          </div>
          <div className="cards">
            {TOOLS.map(([slug, key, en, pKey, p, icon]) => (
              <Link key={slug} className="card" href={`/toolkit/${slug}`} style={{ minHeight: 240 }}>
                <div className="ic"><ScIcon name={icon} size={26} /></div>
                <h3>{t(key, en)}</h3>
                <p>{t(pKey, p)}</p>
                <span className="more"><ScIcon name="arrow" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="w">
          <div className="split">
            <div>
              <span className="eyebrow">{t('bd_e', 'Beyond supply')}</span>
              <h2>{t('bd_h', 'Builda is where our experience goes digital.')}</h2>
              <p className="lead" style={{ margin: '24px 0 32px' }}>{t('bd_lead', 'St. Chris Global is a shareholder in Builda, a construction commerce platform for Lagos. It brings verified suppliers, price comparison, protected payment and delivery into one place.')}</p>
              <div className="row"><Link className="btn o" href="/builda">{t('bd_btn', 'How Builda works')}</Link></div>
            </div>
            <div className="panel">
              <h3>What Builda is built to do</h3>
              {([['shield', 'Protected payment', 'Funds held in escrow and released as delivery is confirmed.'], ['check', 'Verified suppliers', 'Checked before they can sell, with records kept.'], ['scale', 'Clear prices', 'Compare offers on the same item before you commit.'], ['truck', 'Tracked delivery', 'From supplier to site, with confirmation at the gate.']] as const).map(([ic, b, s]) => (
                <div className="pt" key={b}><i><ScIcon name={ic} size={22} /></i><div><b>{b}</b><span>{s}</span></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="person">
            <div className="portrait"><Pic k="chris-iyoha" alt="Chris Iyoha" pos="50% 20%" sizes="(min-width: 960px) 40vw, 100vw" /></div>
            <div>
              <span className="eyebrow">{t('nav_leadership', 'Leadership')}</span>
              <p className="quote">Visionary leadership. Enterprise growth. Lasting impact.</p>
              <p className="lead" style={{ margin: '26px 0 30px' }}>Chris Iyoha leads St. Chris Global and builds it through long term partnerships. Alongside the business he trains and mentors executives and emerging leaders.</p>
              <Link className="btn k" href="/leadership">Meet Chris Iyoha</Link>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="box split-box" style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 40, alignItems: 'center', padding: 56 }}>
            <div>
              <span className="eyebrow">Strategic partnership</span>
              <h2 style={{ fontSize: 'clamp(30px,3.6vw,46px)' }}>Major distributor of GeePee Water Tanks.</h2>
              <p className="lead" style={{ marginTop: 18 }}>Africa&apos;s No. 1 water tank manufacturer. We supply dealers, contractors, developers and households, with sizes, price and delivery confirmed in writing.</p>
            </div>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <Link className="btn k" href="/geepee">The partnership</Link>
              <Link className="btn g" href="/toolkit/tank">Size your tank</Link>
            </div>
          </div>
        </div>
      </section>

      {journal.items.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="w">
            <div className="sec-h">
              <div>
                <span className="eyebrow">{t('nav_journal', 'Journal')}</span>
                <h2>{t('jn_h2', 'Practical guides from the Materials Desk.')}</h2>
              </div>
              <Link className="btn g" href="/journal">{t('jn_all', 'All articles')}</Link>
            </div>
            <div className="cards">{journal.items.map((a) => <JournalCard key={a.id} a={a} />)}</div>
          </div>
        </section>
      )}

      {videos.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="w">
            <div className="sec-h">
              <div>
                <span className="eyebrow">Social media and videos</span>
                <h2>Watch, play and earn.</h2>
              </div>
              <Link className="btn g" href="/media">All videos</Link>
            </div>
            <div className="vgrid">{videos.slice(0, 4).map((v) => <VideoCard key={v.id} v={v} />)}</div>
          </div>
        </section>
      )}

      <section className="cta" style={{ marginBottom: 0 }}>
        <div className="w">
          <h2>{t('cta_h', 'Tell us what the job needs.')}</h2>
          <p>{t('cta_p', 'Build a project list, send it to us, and get a written quotation with price, availability and delivery.')}</p>
          <Link className="btn w2" href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
        </div>
      </section>
    </div>
  );
}
