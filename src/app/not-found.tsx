import type { Metadata } from 'next';
import '@/app/(site)/site.css';
import { SiteShell } from '@/components/site/SiteShell';
import { NotFoundView } from '@/components/NotFoundView';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };
export const dynamic = 'force-dynamic';

/** Addresses that match no route at all (the site layout does not wrap these, so the site frame is added here). */
export default function NotFound() {
  return <SiteShell><NotFoundView /></SiteShell>;
}
