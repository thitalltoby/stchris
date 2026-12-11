import 'server-only';
import { db } from './db';
import { parseVideo, type Video } from '@/lib/video';

/** Published media items with a YouTube or Instagram link, for the Watch page and the home page (Console → Media centre) */
export async function getVideos(): Promise<Video[]> {
  const items = await db.mediaItem.findMany({ where: { status: 'PUBLISHED', videoUrl: { not: null } }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }).catch(() => []);
  return items.map((m) => parseVideo(m.id, m.videoUrl, m.title)).filter((v): v is Video => !!v);
}
