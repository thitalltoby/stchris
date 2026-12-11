/* eslint-disable @next/next/no-img-element -- small PNG logo */
import Link from 'next/link';
import { getT } from '@/server/lang';
import { getSiteCompany } from '@/server/site-company';
import { getSetting } from '@/server/settings';
import { CookieSettingsButton } from '../ConsentAnalytics';
import { SiteNotice } from '../SiteNotice';
import { SiteProvider } from './SiteProvider';
import { Header } from './Header';
import { ProgressDrawer } from './ProgressDrawer';

async function Footer({ cookieSettings }: { cookieSettings: boolean }) {
  const [t, co, c, exec] = await Promise.all([getT(), getSiteCompany(), getSetting('company'), getSetting('executive')]);
  const social = ([['Instagram', exec.instagram], ['LinkedIn', exec.linkedin], ['Facebook', exec.facebook], ['X', exec.x]] as const).filter(([, u]) => u.startsWith('https://'));
  return (
    <footer className="sc-f">
      <div className="w">
        <div className="g">
          <div>
            <img className="lg" src="/brand/stchris-logo-dark.png" alt="St. Chris Global" width={178} height={50} />
            <p style={{ maxWidth: 300 }}>{t('ft_desc', 'Building materials, bath and kitchen, interiors and sourcing. Shareholder in Builda.')}</p>
          </div>
          <nav aria-labelledby="ft-company">
            <h2 id="ft-company">{t('ft_company', 'Company')}</h2>
            <Link href="/about">{t('ft_about', 'About')}</Link>
            <Link href="/divisions">{t('nav_divisions', 'Divisions')}</Link>
            <Link href="/leadership">{t('nav_leadership', 'Leadership')}</Link>
            <Link href="/geepee">GeePee</Link>
            <Link href="/opportunities">Opportunities</Link>
          </nav>
          <nav aria-labelledby="ft-work">
            <h2 id="ft-work">{t('ft_work', 'Work with us')}</h2>
            <Link href="/catalogue">{t('nav_catalogue', 'Catalogue')}</Link>
            <Link href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
            <Link href="/toolkit">{t('nav_toolkit', 'Toolkit')}</Link>
            <Link href="/journal">{t('nav_journal', 'Journal')}</Link>
            <Link href="/media">Watch</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/builda">Builda</Link>
            <Link href="/contact">{t('nav_contact', 'Contact')}</Link>
          </nav>
          <address style={{ fontStyle: 'normal' }}>
            <h2>{t('ft_office', 'Head office')}</h2>
            {co.address && <p>{co.address}</p>}
            {co.phones.map(([label, tel]) => <a key={tel} href={`tel:${tel}`}>{label}</a>)}
            {co.email && <a href={`mailto:${co.email}`}>{co.email}</a>}
            {!co.address && !co.phones.length && !co.email && <Link href="/contact">Send us a message</Link>}
            {social.length > 0 && <div className="soc">{social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener noreferrer">{n}</a>)}</div>}
          </address>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} {c.legalName}{c.registrationNumber ? ` · ${c.registrationNumber}` : ''}. All rights reserved.</span>
          <span>
            <Link href="/privacy">{t('foot_priv', 'Privacy Policy')}</Link>
            <Link href="/terms">{t('foot_terms', 'Terms and Conditions')}</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/login">Customer sign-in</Link>
            <Link href="/admin/login">Staff sign-in</Link>
            {cookieSettings && <CookieSettingsButton className="" />}
          </span>
        </div>
      </div>
    </footer>
  );
}

/** The public site's frame: header, footer, progress drawer and toasts. */
export async function SiteShell({ children, cookieSettings = false }: { children: React.ReactNode; cookieSettings?: boolean }) {
  const company = await getSiteCompany();
  return (
    <div className="sc ed">
      <SiteProvider company={company}>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteNotice />
        <Header />
        <main id="main">{children}</main>
        <Footer cookieSettings={cookieSettings} />
        <ProgressDrawer />
      </SiteProvider>
    </div>
  );
}
