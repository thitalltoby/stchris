import 'server-only';
import { cache } from 'react';
import { getSetting } from './settings';
import type { Company } from '@/components/site/SiteProvider';

/**
 * Contact details for the public site, from Settings → Company. The phone field may hold several numbers separated by
 * commas, semicolons or slashes; each becomes its own call button.
 */
export const getSiteCompany = cache(async (): Promise<Company> => {
  const [c, exec] = await Promise.all([getSetting('company'), getSetting('executive')]);
  const phones = c.phone.split(/[,;/]/).map((p) => p.trim()).filter(Boolean).map((p): [string, string] => [p, p.replace(/[^+\d]/g, '')]).filter(([, tel]) => tel.length >= 6);
  return { phones, email: c.email.trim(), address: c.address.trim(), instagram: exec.instagram.trim(), youtube: '' };
});
