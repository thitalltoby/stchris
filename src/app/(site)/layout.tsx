import './site.css';
import { ConsentAnalytics } from '@/components/ConsentAnalytics';
import { Reveal } from '@/components/Reveal';
import { SiteShell } from '@/components/site/SiteShell';
import { getAnalytics } from '@/server/integrations/providers/analytics';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const analytics = await getAnalytics();
  return (
    <>
      <Reveal />
      <SiteShell cookieSettings={!!analytics}>{children}</SiteShell>
      {analytics && <ConsentAnalytics cfg={analytics} />}
    </>
  );
}
