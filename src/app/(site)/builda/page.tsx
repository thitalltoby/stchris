import Link from 'next/link';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { Pic } from '@/components/site/Pic';
import { ScIcon } from '@/components/site/ScIcon';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/builda', {
  title: 'Builda',
  description: 'Builda is a construction commerce platform for Lagos, built with St. Chris Global as a shareholder: verified suppliers, clear prices, protected payment and tracked delivery.',
});

/** Links to the Builda site and demo app. Builda is a separate venture with its own terms. */
const BUILDA_SITE = 'https://claude.ai/artifact/RG7uY8kDRkqiZxh4f5rSP3';
const BUILDA_DEMO = 'https://claude.ai/artifact/1yFbokwSJ4iFWZ75L4sPVn';

export default function BuildaPage() {
  return (
    <div className="np">
      <PageHead eyebrow="Group venture" title="Builda. Build without boundaries."
        lead="A construction commerce platform for Lagos, built with St. Chris Global as a shareholder. It puts buying, paying and delivery for building materials on one safer, clearer footing.">
        <div className="row" style={{ marginTop: 34 }}>
          <a className="btn o" href={BUILDA_SITE} target="_blank" rel="noopener noreferrer">Visit the Builda site<span className="sr"> (opens in a new tab)</span></a>
          <a className="btn g" href={BUILDA_DEMO} target="_blank" rel="noopener noreferrer">Try the demo app<span className="sr"> (opens in a new tab)</span></a>
        </div>
      </PageHead>
      <section style={{ paddingTop: 50 }}>
        <div className="w">
          <div className="band" style={{ margin: '0 0 70px' }}><Pic k="site-workers-rebar" alt="Site workers" pos="50% 70%" sizes="(min-width: 1200px) 1144px, 100vw" priority /></div>
          <div className="split">
            <div>
              <span className="eyebrow">Why it exists</span>
              <h2>Buying materials in Nigeria carries risk. Builda is built to take it out.</h2>
              <p className="lead" style={{ marginTop: 22 }}>Prices move fast, quality varies, and paying upfront to a supplier you cannot check is how projects stall. St. Chris Global has traded in this market for years, and that experience shaped what Builda is designed to fix.</p>
            </div>
            <div className="panel" style={{ background: 'var(--soft)' }}>
              <h3>Four portals, one platform</h3>
              {([['user', 'Customer portal', 'Homeowners, developers and contractors buying materials.'], ['store', 'Builda Business', 'Suppliers listing stock and receiving orders.'], ['hat', 'Professional portal', 'Engineers, artisans and contractors offering services.'], ['truck', 'Logistics portal', 'Delivery partners moving goods from supplier to site.']] as const).map(([ic, b, s]) => (
                <div className="pt" key={b}><i style={{ background: 'var(--wh)' }}><ScIcon name={ic} size={22} /></i><div><b>{b}</b><span>{s}</span></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <span className="eyebrow">Built into every order</span>
          <h2 style={{ maxWidth: 720 }}>The rules the platform runs on.</h2>
          <div className="cards" style={{ marginTop: 44 }}>
            {([['shield', 'Payments verified on the server', 'A payment counts only when it is confirmed by the payment partner. Nothing is marked paid on a screen alone.'], ['lock', 'Records that stay put', 'Orders are saved as fixed snapshots, documents sit behind private links, and every important action is logged.'], ['check', 'Honest badges', 'A verified badge appears only after real checks. Financing is led by licensed partners, never promised in advance.']] as const).map(([ic, h, p]) => (
              <div className="card" key={h}><div className="ic"><ScIcon name={ic} size={26} /></div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="w">
          <span className="eyebrow">Where it stands</span>
          <h2 style={{ maxWidth: 700 }}>In build, with partners in sandbox.</h2>
          <p className="lead" style={{ margin: '22px 0 10px' }}>We would rather be exact than loud. The product and a working demo exist. Payment, insurance and financing partners are being connected in test mode, and a public launch date has not been announced.</p>
          <div style={{ marginTop: 28 }}>
            {['Product built', 'Demo app live', 'Partners in sandbox', 'Launch date not announced'].map((p) => <span key={p} className="pill">{p}</span>)}
          </div>
        </div>
      </section>
      <section>
        <div className="w">
          <div className="box split-box" style={{ padding: 50, display: 'grid', gridTemplateColumns: '1.2fr .8fr', gap: 30, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">For St. Chris customers</span>
              <h2 style={{ fontSize: 'clamp(28px,3.4vw,42px)' }}>Supplying on Builda, or sourcing through it?</h2>
              <p className="lead" style={{ marginTop: 14 }}>Talk to the St. Chris team about how our trade relationships connect to the platform.</p>
            </div>
            <div className="row" style={{ justifyContent: 'flex-end' }}><Link className="btn k" href="/contact">Talk to us</Link></div>
          </div>
        </div>
      </section>
    </div>
  );
}
