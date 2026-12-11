import { getT } from '@/server/lang';
import { getSiteCompany } from '@/server/site-company';
import { getSetting } from '@/server/settings';
import { getAnalytics } from '@/server/integrations/providers/analytics';
import { enabledMessagingChannels } from '@/server/integrations';
import { pageMetadata } from '@/server/seo';
import { PageHead } from '@/components/site/PageHead';
import { ClearData } from '@/components/site/ClearData';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata('/privacy', { title: 'Privacy Policy', description: 'How St. Chris Global Limited collects, uses and protects personal data under the Nigeria Data Protection Act 2023.' });

export default async function PrivacyPage() {
  const [t, co, c, analytics, channels] = await Promise.all([getT(), getSiteCompany(), getSetting('company'), getAnalytics(), enabledMessagingChannels()]);
  const phones = co.phones.map(([l]) => l).join(', ');
  return (
    <div className="np">
      <PageHead eyebrow="Legal" title={t('foot_priv', 'Privacy Policy')} />
      <section style={{ paddingTop: 20 }}>
        <div className="w">
          <div className="legal">
            <span className="upd">Last updated 10 December 2026</span>
            <p><b>Draft for legal review.</b> This policy was prepared for St. Chris Global Limited and should be reviewed by qualified Nigerian counsel before the site goes live.</p>
            <nav className="toc" aria-label="On this page">
              <a href="#pv1">Who we are</a><a href="#pv2">What we collect</a><a href="#pv4">Your rights</a><a href="#pv7">Cookies and this device</a><a href="#pv10">Contact</a>
            </nav>
            <h2 id="pv1">1. Who we are</h2>
            <p>{c.legalName} (&quot;St. Chris&quot;, &quot;we&quot;, &quot;us&quot;) is a Nigerian company supplying building materials, bathroom and kitchen products, interior finishing and related services.{co.address ? ` Our head office is at ${co.address}.` : ''} We are the data controller for personal data collected through this website.</p>
            <h2 id="pv2">2. What we collect</h2>
            <ul>
              <li><b>Details you give us:</b> your name, phone number, email address, delivery location, the details of your requirement, the items on your project list, any message you write and any documents you upload.</li>
              <li><b>Accounts:</b> if you register, your name, email address and a securely hashed password, and the requests and quotations linked to your account.</li>
              <li><b>Your project list:</b> the items, quantities and notes you add. Before you sign in, your list is kept on our systems against a random token stored in a cookie in your browser; once you sign in it belongs to your account. It is not a request until you send it.</li>
              <li><b>Technical data:</b> IP address and browser type, used for security, to limit abuse and for audit records.</li>
              <li><b>Calls:</b> if you phone us, we may note your name, number and what you asked for so we can follow up.</li>
            </ul>
            <p>We do not ask for card numbers, bank details, passwords (other than for your own account) or government ID numbers through this website. Please do not send them in a message.</p>
            <h2 id="pv3">3. Why we use it, and our lawful basis</h2>
            <ul>
              <li>To prepare, send and follow up a quotation you asked for, and to take steps at your request before a contract (contract and pre-contract steps).</li>
              <li>To answer your questions and keep a record of our dealings (legitimate interests, and your consent where you tick the box on our forms).</li>
              <li>To keep your account and the site secure (legitimate interests).</li>
              <li>To meet legal, tax and regulatory duties, and to protect against fraud (legal obligation and legitimate interests).</li>
            </ul>
            <p>We do not sell your personal data. We do not use it for automated decisions that significantly affect you.</p>
            <h2 id="pv4">4. Your rights</h2>
            <p>Under the Nigeria Data Protection Act 2023 you may ask us to give you access to your personal data, correct it, delete it, restrict or object to how we use it, give it to you in a portable format, and withdraw consent at any time. Withdrawing consent does not affect what we did before. To use any right, contact us using section 10. You may also complain to the Nigeria Data Protection Commission.</p>
            <h2 id="pv5">5. Who we share it with</h2>
            <p>Only with those who need it to serve you: authorised St. Chris staff according to their role, manufacturers or suppliers where we must order or confirm an item for you, delivery and logistics partners, professional advisers, and service providers who host our systems or deliver our emails{channels.sms || channels.whatsapp ? ' and messages' : ''}, all bound to protect it. Documents are stored privately and shared only through short-lived links. We may disclose data where the law or a competent authority requires it.</p>
            <h2 id="pv6">6. Keeping it safe, and for how long</h2>
            <p>We use reasonable technical and organisational measures to protect your data, and we limit access to those who need it. We keep personal data only as long as needed for the purpose it was collected for, to deal with disputes, and to meet legal and tax record-keeping duties, and then delete or anonymise it. No online system is perfectly secure, so please tell us at once if you think your details were misused.</p>
            <h2 id="pv7">7. Cookies, and what this site stores on your device</h2>
            <p>We use essential cookies to keep you signed in, to keep your project list between visits, and to remember your cookie choice and your light or dark choice. We do not use advertising cookies.</p>
            <p>Your browser&apos;s local storage holds your toolkit points, badges, streak and planner ticks, and the references of requests you sent from this device. That stays on your device. You can erase it, with your light or dark choice, using the button below or through your browser settings.</p>
            {analytics
              ? <p>With your permission only, this website uses {analytics.provider === 'ga4' ? 'Google Analytics' : 'Plausible Analytics'} to count visits and see which pages are used. It is not loaded until you accept it, and you can change your choice with Cookie settings at the bottom of every page.</p>
              : <p>Analytics are not enabled.</p>}
            <p>Videos on the Watch page load from YouTube or Instagram only when you press play, and those services may then set their own cookies.</p>
            {(channels.sms || channels.whatsapp) && <p>If you tick the box on a request form, we send short status messages about that request by {[channels.sms ? 'SMS' : '', channels.whatsapp ? 'WhatsApp' : ''].filter(Boolean).join(' and ')} to the phone number you gave.</p>}
            <p><ClearData /></p>
            <h2 id="pv8">8. Children</h2>
            <p>Our website is for adults and businesses. We do not knowingly collect personal data from anyone under 18. If you think a child has given us details, please contact us and we will delete them.</p>
            <h2 id="pv9">9. Transfers abroad and links</h2>
            <p>Some of our service providers or suppliers may handle data outside Nigeria. Where that happens we take steps to make sure your data stays protected as the law requires. Links to other sites, including Builda, are outside this policy. Builda is a separate venture with its own privacy terms.</p>
            <h2 id="pv10">10. Contact, and changes to this policy</h2>
            <p>{phones ? `Call ${phones}, ` : ''}{co.email ? `email ${co.email}, ` : ''}or write to our head office address above. You can also use the Ask a question form on the Contact page. We may update this policy and will change the date at the top when we do.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
