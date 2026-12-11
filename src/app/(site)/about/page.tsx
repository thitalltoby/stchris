import { getT } from '@/server/lang';
import { getSetting } from '@/server/settings';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { Pic } from '@/components/site/Pic';

export const dynamic = 'force-dynamic';

export const generateMetadata = () => pageMetadata('/about', {
  title: 'Company',
  description: 'St. Chris Global Limited works across building materials, construction supplies, bathroom and kitchen solutions, sanitary ware, plumbing, water storage, tiles and interior finishing.',
});

export default async function AboutPage() {
  const [t, facts] = await Promise.all([getT(), getSetting('facts')]);
  const since = facts.find((f) => f.id === 'history-since')?.value.trim();
  return (
    <div className="np">
      <PageHead eyebrow={t('nav_company', 'Company')} title="A diversified Nigerian business, built on dependable supply."
        lead="St. Chris Global Limited works across building materials, construction supplies, bathroom and kitchen solutions, sanitary ware, plumbing, water storage, tiles and interior finishing." />
      <section style={{ paddingTop: 50 }}>
        <div className="w">
          <div className="band" style={{ margin: '0 0 22px' }}><Pic k="team-meeting" alt="Team meeting" pos="50% 40%" sizes="(min-width: 1200px) 1144px, 100vw" priority /></div>
          <div className="two">
            <div className="box">
              <h2 className="h3">Who we are</h2>
              <p>We source, import, procure and distribute, at wholesale and retail, for individuals, retailers, contractors, property developers, construction companies, corporate organisations and institutional buyers.{since ? ` According to available public company records, our business history dates back to ${since}.` : ''}</p>
            </div>
            <div className="box">
              <h2 className="h3">How we supply</h2>
              <ul className="list">
                <li>Wholesale and B2B for retailers, distributors, contractors and developers</li>
                <li>Retail supply for homeowners, quoted in writing like any other order</li>
                <li>Importation and procurement from local and international manufacturers</li>
                <li>Project and institutional supply for structured requirements</li>
              </ul>
            </div>
            <div className="box">
              <h2 className="h3">Our vision</h2>
              <p>To become a leading and trusted diversified building materials and home solutions enterprise, recognised for quality products, dependable supply, strong commercial partnerships and exceptional customer service across Nigeria and selected international markets.</p>
            </div>
            <div className="box">
              <h2 className="h3">Our approach</h2>
              <p>We confirm price, availability and delivery in a written quotation instead of publishing a number that may not apply to your job. Every enquiry gets a reference, so nothing gets lost.</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <span className="eyebrow">The group today</span>
          <h2 style={{ maxWidth: 760 }}>Established supply, with a platform arm taking shape.</h2>
          <div className="tl">
            <div><b>SUPPLY</b><span>Materials, bath, kitchen, interiors</span><small>The core trading business, quoted and delivered in Lagos.</small></div>
            <div><b>SOURCING</b><span>Procurement and importation</span><small>Finding, checking and bringing in products that are hard to find.</small></div>
            <div><b>PARTNERSHIPS</b><span>GeePee Water Tanks</span><small>Major distributor and strategic partner.</small></div>
            <div><b>PLATFORM</b><span>Shareholder in Builda</span><small>A construction commerce platform for Lagos, in build.</small></div>
          </div>
        </div>
      </section>
    </div>
  );
}
