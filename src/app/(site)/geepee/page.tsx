import Link from 'next/link';
import { pageMetadata } from '@/server/seo';
import { db } from '@/server/db';
import { PageHead } from '@/components/site/PageHead';
import { Pic } from '@/components/site/Pic';
import { AddAndGo } from '@/components/site/AddAndGo';
import { GEEPEE } from '@/content/geepee';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/geepee', {
  title: 'GeePee Water Tanks',
  description: "St. Chris Global is a major distributor and strategic partner of GeePee Group, Africa's No. 1 water tank manufacturer. Wholesale, dealer, project and retail supply, quoted in writing.",
  image: 'geepee-tanks-trio',
});

const TANK = 'Water storage tank, GeePee';

export default async function GeePeePage() {
  const story = await db.article.findFirst({ where: { slug: GEEPEE.storySlug, status: 'PUBLISHED' }, select: { slug: true } });
  return (
    <div className="np">
      <PageHead eyebrow="Strategic partnership" title="Major distributor of GeePee Water Tanks."
        lead="St. Chris Global is a major distributor and strategic partner of GeePee Group, Africa's No. 1 water tank manufacturer, built on trust, consistency and shared commercial goals.">
        <div className="row" style={{ marginTop: 32 }}>
          <AddAndGo className="btn o" label={TANK}>Quote a tank</AddAndGo>
          <Link className="btn g" href="/toolkit/tank">Size your tank</Link>
        </div>
      </PageHead>
      <section style={{ paddingTop: 50 }}>
        <div className="w">
          <div className="cards">
            {[['Major distributor', 'Wholesale, dealer, project and retail supply, confirmed in a written quotation.'], ['Strategic partner', 'A long term relationship with the manufacturer, not a one off order.'], ['Led from the top', 'Chris Iyoha leads the partnership, which is part of how St. Chris earns trust.']].map(([h, p], i) => (
              <div className="card" key={h}><span className="no">0{i + 1}</span><h2 className="h3">{h}</h2><p>{p}</p></div>
            ))}
          </div>
          <div style={{ marginTop: 80 }}>
            <span className="eyebrow">The range</span>
            <h2>GeePee vertical water storage tanks.</h2>
            <p className="lead" style={{ marginTop: 16 }}>Ribbed vertical tanks for above ground storage, shown here in black, blue and green. Capacities, models and the colours in stock are confirmed in your quotation, with availability and delivery.</p>
          </div>
          <div className="fig cn"><Pic k="geepee-tanks-trio" alt="GeePee tanks in black, blue and green" contain priority sizes="(min-width: 1200px) 1144px, 100vw" /></div>
          <div className="tanks">
            <div className="tcard">
              <div className="fig"><Pic k="geepee-tank-black" alt="Black GeePee tank" contain sizes="(min-width: 960px) 50vw, 100vw" /></div>
              <h3>Black ribbed vertical tank</h3>
              <p>For households, estates and project sites.</p>
              <AddAndGo className="btn k s" label={`${TANK} (black)`}>Quote this tank</AddAndGo>
            </div>
            <div className="tcard">
              <div className="fig"><Pic k="geepee-tank-blue" alt="Blue GeePee tank" contain sizes="(min-width: 960px) 50vw, 100vw" /></div>
              <h3>Blue ribbed vertical tank</h3>
              <p>Same ribbed build, in blue.</p>
              <AddAndGo className="btn k s" label={`${TANK} (blue)`}>Quote this tank</AddAndGo>
            </div>
          </div>
          <div className="two" style={{ marginTop: 22 }}>
            <div className="box"><h2 className="h3">Dealers and resellers</h2><p>Stock GeePee tanks for your customers with a distributor behind you.</p><Link className="btn k s" style={{ marginTop: 20 }} href="/services/dealer-partnership">Become a dealer</Link></div>
            <div className="box"><h2 className="h3">Contractors, developers, households</h2><p>Tell us the capacity and where it goes. We quote it and follow it up.</p>{story && <Link className="btn g s" style={{ marginTop: 20 }} href={GEEPEE.story}>The partnership story</Link>}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
