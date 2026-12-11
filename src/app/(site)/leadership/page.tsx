import Link from 'next/link';
import { pageMetadata } from '@/server/seo';
import { Pic } from '@/components/site/Pic';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/leadership', {
  title: 'Chris Iyoha',
  description: 'Chris Iyoha, Chief Executive Officer of St. Chris Global Limited. Business leader focused on enterprise development and executive mentorship.',
  image: 'chris-iyoha',
});

export default function LeadershipPage() {
  return (
    <div className="np">
      <div className="ph">
        <div className="w">
          <div className="person" style={{ alignItems: 'end' }}>
            <div>
              <span className="eyebrow">Executive profile</span>
              <h1>Chris Iyoha</h1>
              <p className="lead" style={{ marginTop: 20 }}>Chief Executive Officer, St. Chris Global Limited. Business leader focused on enterprise development and executive mentorship.</p>
              <div className="row" style={{ marginTop: 28 }}><Link className="btn g" href="/chris-iyoha">Read the full profile</Link></div>
            </div>
            <div className="portrait"><Pic k="chris-iyoha" alt="Chris Iyoha" pos="50% 20%" sizes="(min-width: 960px) 40vw, 100vw" priority /></div>
          </div>
        </div>
      </div>
      <section style={{ paddingTop: 60 }}>
        <div className="w">
          <p className="quote" style={{ maxWidth: 900 }}>Visionary leadership. Enterprise growth. Lasting impact.</p>
          <div className="cards" style={{ marginTop: 56 }}>
            {[
              ['Leadership beyond business', 'Chris builds enterprises and the people who run them. He trains seasoned professionals, executives and emerging leaders, and speaks up for professional development.'],
              ['A global perspective', 'International training and exposure to global practice shape how he approaches enterprise development, with standards that travel.'],
              ['Vision and impact', 'His vision is for St. Chris Global and the industries it works in to be credible, progressive and globally minded, built through partnerships and opportunity.'],
            ].map(([h, p], i) => <div className="card" key={h}><span className="no">0{i + 1}</span><h2 className="h3">{h}</h2><p>{p}</p></div>)}
          </div>
          <div className="two-up">
            <figure className="fig"><Pic k="presenter-boardroom" alt="" pos="50% 30%" sizes="(min-width: 960px) 50vw, 100vw" /><figcaption>Enterprise development</figcaption></figure>
            <figure className="fig"><Pic k="executive-office" alt="" pos="50% 40%" sizes="(min-width: 960px) 50vw, 100vw" /><figcaption>Executive mentorship</figcaption></figure>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="two">
            <div className="box"><h2 className="h3">Media or speaking</h2><p>Invitations to speak, interview or collaborate.</p><Link className="btn k s" style={{ marginTop: 20 }} href="/contact">Get in touch</Link></div>
            <div className="box"><h2 className="h3">Propose a partnership</h2><p>Distribution, procurement, supply and enterprise development.</p><Link className="btn k s" style={{ marginTop: 20 }} href="/contact">Start a conversation</Link></div>
          </div>
        </div>
      </section>
    </div>
  );
}
