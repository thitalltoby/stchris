'use client';

import { useEffect } from 'react';
import { useSite } from './SiteProvider';

/** Points for reading a journal article (once per article); three reads earn the Reader badge */
export function ReadAward({ slug }: { slug: string }) {
  const { award, update, badge, challenge, game } = useSite();
  useEffect(() => {
    if (!award(`read_${slug}`, 5, 'Article read')) return;
    challenge('read');
    update((g) => { g.reads = (g.reads ?? 0) + 1; });
    if ((game.reads ?? 0) + 1 >= 3) badge('reader');
    // once per article view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
  return null;
}
