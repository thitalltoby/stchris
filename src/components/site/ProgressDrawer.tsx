'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { BADGES, LEVELS, TIPS } from '@/content/toolkit';
import { ScIcon } from './ScIcon';
import { challengeToday, dayNo, lagosToday, levelOf, useSite } from './SiteProvider';

export function ProgressDrawer() {
  const { t, game, drawer, setDrawer, resetGame } = useSite();
  const close = useRef<HTMLButtonElement>(null);
  const [armed, setArmed] = useState(false);
  const [today, setToday] = useState<{ ch: [string, string, string]; tip: string; key: string } | null>(null);

  useEffect(() => {
    if (!drawer) return;
    close.current?.focus();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- today's challenge depends on the visitor's clock
    setToday({ ch: challengeToday(), tip: TIPS[dayNo() % TIPS.length]!, key: `ch_${lagosToday()}` });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer, setDrawer]);

  useEffect(() => {
    if (!armed) return;
    const id = setTimeout(() => setArmed(false), 3500);
    return () => clearTimeout(id);
  }, [armed]);

  const i = levelOf(game.pts);
  const next = LEVELS[i + 1], lo = LEVELS[i]![1];
  const pct = next ? Math.min(100, ((game.pts - lo) / (next[1] - lo)) * 100) : 100;

  return (
    <>
      <div className={`scrim${drawer ? ' on' : ''}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className={`drawer${drawer ? ' on' : ''}`} aria-label={t('rw_title', 'My progress')} aria-hidden={!drawer} inert={!drawer}>
        <div className="row">
          <h2>{t('rw_title', 'My progress')}</h2>
          <button type="button" className="ib" ref={close} onClick={() => setDrawer(false)} aria-label="Close"><ScIcon name="x" size={18} /></button>
        </div>
        <div className="lvl">
          <small>{t('rw_level', 'Builder level')}</small>
          <div className="nm">{LEVELS[i]![0]}</div>
          <div className="prog"><i style={{ width: `${pct}%` }} /></div>
          <small>{next ? `${next[1] - game.pts} points to ${next[0]}` : 'Top level reached'}</small>
        </div>
        <div className="stats">
          <div><b>{game.pts}</b><span>{t('rw_pts', 'Points')}</span></div>
          <div><b>{game.streak}</b><span>{t('rw_streak', 'Day streak')}</span></div>
        </div>
        {today && (
          <>
            <div className="dl">
              <b>{t('rw_today', "Today's challenge")}</b>
              <p>{today.ch[1]}. {game.done[today.key] ? <b style={{ display: 'inline' }}>Done today.</b> : <><Link href={today.ch[2]} onClick={() => setDrawer(false)}>Go</Link> (+15 points)</>}</p>
            </div>
            <div className="dl"><b>{t('rw_tip', 'Tip of the day')}</b><p>{today.tip}</p></div>
          </>
        )}
        <h3>{t('rw_badges', 'Badges')}</h3>
        <div className="bd">
          {BADGES.map((b) => (
            <div key={b.id} className={game.badges[b.id] ? 'on' : ''}>
              <i><ScIcon name={b.icon} size={22} /></i>{b.name}<span className="sr">{game.badges[b.id] ? ' (earned)' : ' (not yet earned)'}</span>
            </div>
          ))}
        </div>
        <div className="dl">
          <b>{t('rw_earn', 'How to earn points')}</b>
          <p>Visit each day, explore pages, use the calculators, finish the quiz, tick the planner and send a project list.</p>
        </div>
        <p className="note">{t('rw_note', 'Points and badges are for fun and have no cash value. Any trade offer is announced separately by the sales team.')}</p>
        <button type="button" className="btn g s" style={{ marginTop: 14 }} onClick={() => { if (!armed) { setArmed(true); return; } resetGame(); setArmed(false); }}>
          {armed ? 'Click again to reset' : t('rw_reset', 'Reset my progress')}
        </button>
      </aside>
    </>
  );
}
