import { getT } from '@/server/lang';
import { getSiteCompany } from '@/server/site-company';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/terms', { title: 'Terms and Conditions', description: 'The terms that apply to the St. Chris Global website and to quotations requested through it.' });

export default async function TermsPage() {
  const [t, co] = await Promise.all([getT(), getSiteCompany()]);
  const phones = co.phones.map(([l]) => l).join(', ');
  return (
    <div className="np">
      <PageHead eyebrow="Legal" title={t('foot_terms', 'Terms and Conditions')} />
      <section style={{ paddingTop: 20 }}>
        <div className="w">
          <div className="legal">
            <span className="upd">Last updated 10 December 2026</span>
            <p><b>Draft for legal review.</b> These terms were prepared for St. Chris Global Limited and should be reviewed by qualified Nigerian counsel before the site goes live.</p>
            <h2>1. About these terms</h2>
            <p>These terms apply to your use of this website and to quotations you request through it. St. Chris Global Limited (&quot;St. Chris&quot;) is a company registered in Nigeria{co.address ? `, with its head office at ${co.address}` : ''}. By using the site you accept these terms. If you do not, please do not use it.</p>
            <h2>2. Information on this site</h2>
            <p>Product descriptions, images and categories are for general guidance. Colours, finishes and sizes can differ from what you see on screen. A product shown here may not be in stock. Nothing on this site is a binding offer to sell.</p>
            <h2>3. Project lists and quotations</h2>
            <p>A project list is a request for a quotation. It is not an order, and it does not commit you or us. A quotation is our written proposal, and it states the products, quantities, price, delivery terms and how long it stays valid. A contract is formed only when you accept a written quotation and we confirm it, or when we both agree in writing.</p>
            <h2>4. Prices, availability and taxes</h2>
            <p>We do not publish prices on the site because they depend on quantity, size, brand, availability and delivery. Prices change with the market. The price that applies is the one in your written quotation while it is valid. Taxes and charges are shown in the quotation where they apply.</p>
            <h2>5. Payment</h2>
            <p>Payment terms are set out in your quotation. Pay only into account details written in a quotation or invoice from St. Chris, and confirm them by calling the numbers on this site before you transfer money. We are not responsible for payments made to any other account.</p>
            <h2>6. Delivery, inspection and risk</h2>
            <p>Delivery dates and charges are stated in your quotation and are estimates unless we agree otherwise. Please inspect goods on delivery and tell us straight away about visible damage or shortages. Risk in the goods passes to you on delivery, and ownership passes when we have received full payment, unless your quotation says otherwise.</p>
            <h2>7. Defects, returns and warranties</h2>
            <p>If goods are faulty or not as described, contact us promptly with your reference and photos so we can put it right in line with your quotation and the law. Manufacturer warranties, including those on GeePee products, are given by the manufacturer on its own terms. Your statutory rights as a consumer under Nigerian law are not affected by these terms.</p>
            <h2>8. Toolkit, calculators and guidance</h2>
            <p>The calculators, quiz and planner are planning aids. Results are estimates based on the figures you enter and common assumptions. They are not engineering, design or safety advice. Please confirm sizes and quantities with a qualified professional and in your quotation before you buy or build.</p>
            <h2>9. Points, levels and badges</h2>
            <p>Points, streaks, levels and badges are for fun and have no cash value. They cannot be exchanged, sold or transferred. We may change, pause or end the programme at any time. Any trade offer will be announced separately by our sales team and stated in a quotation.</p>
            <h2>10. Accounts and acceptable use</h2>
            <p>Keep your account password safe and tell us if you think someone else has used it. Do not misuse the site, attempt to disrupt it or reach what you are not meant to, submit false information, or use it to harm others. We may restrict access where we reasonably think these terms are broken.</p>
            <h2>11. Intellectual property</h2>
            <p>The St. Chris name, logo, design and content belong to St. Chris or its licensors. GeePee names and marks belong to GeePee Group, and other brands belong to their owners. You may view and print pages for your own use, but not copy or reuse them commercially without written permission.</p>
            <h2>12. Other sites, including Builda</h2>
            <p>Links to other websites are provided for convenience. Builda is a separate venture in which St. Chris Global is a shareholder. Its services and terms are its own, and we are not responsible for third party sites.</p>
            <h2>13. Our liability</h2>
            <p>We take care to keep the site accurate and available, but we do not promise it will be error free or always on. To the extent the law allows, we are not liable for indirect or consequential loss, or for loss from relying on general information on the site. Nothing here limits liability that cannot be limited by law, including for fraud or for death or personal injury caused by negligence.</p>
            <h2>14. Changes, governing law and contact</h2>
            <p>We may update these terms, and the version on the site at the time you use it applies. These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State have jurisdiction, unless the law gives you the right to go elsewhere.{phones ? ` Questions: ${phones}.` : ''}{co.email ? ` Email: ${co.email}.` : ''}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
