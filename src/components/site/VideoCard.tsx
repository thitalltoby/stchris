'use client';

/* eslint-disable @next/next/no-img-element -- remote thumbnail, loaded only from the video host */
import { useState } from 'react';
import { embedUrl, thumbUrl, type Video } from '@/lib/video';
import { ScIcon } from './ScIcon';
import { useSite } from './SiteProvider';

/** A video that loads from YouTube or Instagram only when the visitor presses play */
export function VideoCard({ v }: { v: Video }) {
  const { award, update, challenge, badge, game } = useSite();
  const [playing, setPlaying] = useState(false);
  const yt = v.platform === 'yt', name = yt ? 'YouTube' : 'Instagram', thumb = thumbUrl(v);
  function play() {
    setPlaying(true);
    if (award(`vid_${v.id}`, 5, 'Video watched')) {
      update((g) => { g.watched[v.id] = 1; });
      challenge('watch');
      if (Object.keys(game.watched).length + 1 >= 2) badge('watch');
    }
  }
  return (
    <div className="vc">
      {playing
        ? <iframe src={embedUrl(v)} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
        : (
          <button type="button" className="vf" onClick={play} aria-label={`Play ${v.title}`}>
            {thumb && <img src={thumb} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />}
            <span className="pv">{name}</span>
            <span className="pl"><ScIcon name="play" size={26} /></span>
            <span className="lg2">{v.title}</span>
          </button>
        )}
      <h3>{v.title}</h3>
      <a className="o" href={v.url} target="_blank" rel="noopener noreferrer">Open on {name}</a>
    </div>
  );
}
