import Link from 'next/link';
import { getT } from '@/server/lang';
import { getListView } from '@/server/project-list';
import { getSiteCompany } from '@/server/site-company';
import { getCustomerPrefill, getFormService } from '@/server/site-forms';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { RequestForm } from '@/components/site/RequestForm';
import { ScIcon } from '@/components/site/ScIcon';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/quote', { title: 'Request a quotation', description: 'Send St. Chris Global your project list and get a written quotation with price, availability and delivery. You get a reference number straight away.' });

export default async function QuotePage() {
  const [t, list, service, prefill, co] = await Promise.all([getT(), getListView(), getFormService('materials-quotation'), getCustomerPrefill(), getSiteCompany()]);
  return (
    <div className="np">
      <PageHead eyebrow={t('cta_quote', 'Request a quotation')} title={t('q_h1', 'Send us your project list.')}
        lead={t('q_lead', 'A project list asks for a quotation. It is not an order and commits neither side. You get a reference number straight away.')} />
      <section style={{ paddingTop: 40 }}>
        <div className="w">
          <div className="two" style={{ gridTemplateColumns: '1.2fr .8fr', alignItems: 'start' }}>
            <div className="box">
              {service
                ? <RequestForm service={service} lines={list.lines} prefill={prefill} kind="Project list" submitLabel={t('q_send', 'Send project list')} consentText={t('q_consent', 'I agree that St. Chris Global may use these details to prepare and follow up my quotation, as set out in the')} />
                : <p>Quotation requests are paused for a moment. Please call the team, or <Link href="/request">use the full request form</Link>.</p>}
              <p className="note">Need to attach a bill of quantities, or buying for a large project? Use the <Link href="/request?service=project-bulk-supply">project and bulk supply form</Link>.</p>
            </div>
            <div className="box">
              <h2 className="h3">{t('q_talk', 'Prefer to talk?')}</h2>
              <p style={{ marginBottom: 18 }}>{t('q_call', 'Call the St. Chris team directly.')}</p>
              {co.phones.map(([label, tel]) => <a key={tel} href={`tel:${tel}`} className="btn g" style={{ margin: '0 10px 10px 0', background: 'var(--wh)' }}><ScIcon name="phone" size={18} />{label}</a>)}
              {co.address && <p className="note" style={{ marginTop: 22 }}>{co.address}.</p>}
              <p className="note"><b>Safety tip:</b> pay only to account details written in your quotation, and confirm them by calling the numbers above.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
