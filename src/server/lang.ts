import 'server-only';
import { english, type Tr } from '@/content/i18n';

/**
 * The text helper for server components: t('hero_h1', 'English text') returns the English text. The site is in
 * English only; the keys match the dormant translation table in src/content/i18n.ts.
 */
export async function getT(): Promise<Tr> {
  return english;
}
