import Image from 'next/image';
import { db } from '@/server/db';
import { isServable } from '@/server/scan';
import { PHOTO_ALT, PRODUCT_SHOTS } from '@/content/photos';

/**
 * A photograph that fills its frame (.fig, .stack, .band, .portrait, .pic): a bundled key ("geepee-tank-black") or a
 * library photo ("media:<id>"). A library photo that is missing or held back by the upload scan renders nothing, so the
 * frame's own background shows.
 */
export async function Pic({ k, alt, pos, contain, sizes = '(min-width: 960px) 50vw, 100vw', priority = false }: { k: string | null | undefined; alt?: string; pos?: string; contain?: boolean; sizes?: string; priority?: boolean }) {
  if (!k) return null;
  let src = `/photos/${k}.jpg`, text = alt ?? PHOTO_ALT[k] ?? '';
  if (k.startsWith('media:')) {
    const doc = await db.document.findFirst({ where: { id: k.slice(6), visibility: 'PUBLIC', section: 'media' }, select: { id: true, title: true, scanStatus: true } });
    if (!doc || !isServable(doc.scanStatus)) return null;
    src = `/media/${doc.id}`;
    text = alt ?? doc.title ?? '';
  }
  return <Image className={`ph-i${contain ?? PRODUCT_SHOTS.has(k) ? ' contain' : ''}`} src={src} alt={text} fill sizes={sizes} quality={85} preload={priority} style={pos ? { objectPosition: pos } : undefined} />;
}
