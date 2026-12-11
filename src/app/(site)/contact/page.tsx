import Link from 'next/link';
import { getT } from '@/server/lang';
import { getSiteCompany } from '@/server/site-company';
import { getSetting } from '@/server/settings';
import { getCustomerPrefill, getFormService } from '@/server/site-forms';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { RequestForm } from '@/components/site/RequestForm';
import { ScIcon } from '@/components/site/ScIcon';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/contact', { title: 'Contact', description: 'Contact St. Chris Global Limited: head office in Orile-Iganmu, Lagos, telephone, email, or send a question to the team.' });

export default async function ContactPage() {
  const [t, co, c, service, prefill] = await Promise.all([getT(), getSiteCompany(), getSetting('company'), getFormService('ask-a-question'), getCustomerPrefill()]);
  const wa = c.whatsapp.replace(/\D/g, '');
  return (
    <div className="np">
      <PageHead eyebrow={t('nav_contact', 'Contact')} title="Talk to the St. Chris team." lead="Choose the route that fits and we will get you to the right person." />
      <section style={{ paddingTop: 40 }}>
        <div className="w">
          <div className="two">
            <div className="box">
              <h2 className="h3">Head office</h2>
              <p>{c.legalName}{co.address && <><br />{co.address}</>}</p>
              {c.officeHours && <p className="note">{c.officeHours}</p>}
            </div>
            <div className="box">
              <h2 className="h3">Call</h2>
              {co.phones.length ? co.phones.map(([label, tel]) => <a key={tel} href={`tel:${tel}`} className="btn g" style={{ margin: '0 10px 10px 0', background: 'var(--wh)' }}><ScIcon name="phone" size={18} />{label}</a>) : <p>Telephone numbers will appear here once confirmed. Send a message below in the meantime.</p>}
              {/^[1-9]\d{9,14}$/.test(wa) && <p className="note"><a href={`https://wa.me/${wa}`} rel="noopener noreferrer">Message us on WhatsApp</a></p>}
            </div>
            <div className="box">
              <h2 className="h3">Email</h2>
              {co.email && <p><a href={`mailto:${co.email}`} style={{ color: 'var(--orT)', fontWeight: 600 }}>{co.email}</a></p>}
              <p className="note">{t('mail_note', 'Include your reference number if you have one. For quotations, the project list is the fastest route.')}</p>
            </div>
            <div className="box">
              <h2 className="h3">Ask a question</h2>
              <p style={{ marginBottom: 18 }}>Distributors, makers, partners and press, tell us what you need.</p>
              {service
                ? <RequestForm service={service} prefill={prefill} kind="Enquiry" submitLabel="Send" consentText="I agree to the use of these details to reply to me, as set out in the" />
                : <p>Use the telephone numbers or email address on this page.</p>}
            </div>
            <div className="box">
              <h2 className="h3">Materials quoted</h2>
              <p>Build a project list and get a written quotation.</p>
              <div className="row" style={{ marginTop: 20 }}>
                <Link className="btn k s" href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
                <Link className="btn g s" style={{ background: 'var(--wh)' }} href="/faq">Read the FAQ</Link>
              </div>
            </div>
            <div className="box">
              <h2 className="h3">Already sent a request?</h2>
              <p>Sign in with the email you used to follow it, answer questions from the team and accept a quotation online.</p>
              <div className="row" style={{ marginTop: 20 }}>
                <Link className="btn k s" href="/portal">My portal</Link>
                <Link className="btn g s" style={{ background: 'var(--wh)' }} href="/toolkit/track">Track a request</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
