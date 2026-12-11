import Link from 'next/link';
import { getT } from '@/server/lang';
import { getFaqs } from '@/server/content';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { FaqList } from '@/components/site/FaqList';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/faq', { title: 'FAQ', description: 'Quotations, delivery, payment, GeePee tanks, Builda and your data: questions about buying from St. Chris Global, answered.' });

export default async function FaqPage() {
  const [t, faqs] = await Promise.all([getT(), getFaqs()]);
  return (
    <div className="np">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }} />
      <PageHead eyebrow="FAQ" title={t('faq_h', 'Questions, answered.')} lead={t('faq_lead', "Quotations, delivery, payment, GeePee tanks, Builda and your data. Can't find it? Call us.")} />
      <FaqList faqs={faqs.map((f) => ({ id: f.id, category: f.category, question: f.question, answer: f.answer }))} />
      <section style={{ paddingTop: 40 }}>
        <div className="w">
          <div className="box" style={{ display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <div><h2 className="h3">Still need help?</h2><p>Call the team or send us a question.</p></div>
            <Link className="btn k" href="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
