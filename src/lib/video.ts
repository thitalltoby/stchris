/** YouTube and Instagram video links, for the click-to-play cards on the Watch page. Anything else is not embedded. */
export interface Video { id: string; platform: 'yt' | 'ig'; key: string; url: string; title: string }

export function parseVideo(id: string, url: string | null | undefined, title: string): Video | null {
  if (!url) return null;
  let u: URL;
  try { u = new URL(url); } catch { return null; }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  if (host === 'youtu.be') { const key = u.pathname.slice(1).split('/')[0]; return key && /^[\w-]{6,20}$/.test(key) ? { id, platform: 'yt', key, url, title } : null; }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const m = /^\/(?:shorts|embed|live)\/([\w-]{6,20})/.exec(u.pathname);
    const key = m?.[1] ?? u.searchParams.get('v') ?? '';
    return /^[\w-]{6,20}$/.test(key) ? { id, platform: 'yt', key, url, title } : null;
  }
  if (host === 'instagram.com') {
    const m = /^\/(?:reel|reels|p|tv)\/([\w-]{5,40})/.exec(u.pathname);
    return m ? { id, platform: 'ig', key: m[1]!, url, title } : null;
  }
  return null;
}

export const embedUrl = (v: Video) => (v.platform === 'yt' ? `https://www.youtube-nocookie.com/embed/${v.key}?autoplay=1&rel=0&playsinline=1` : `https://www.instagram.com/reel/${v.key}/embed/`);
export const thumbUrl = (v: Video) => (v.platform === 'yt' ? `https://i.ytimg.com/vi/${v.key}/hqdefault.jpg` : null);
