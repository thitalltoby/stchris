'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { english, type Tr } from '@/content/i18n';
import { BADGES, CHALLENGES, LEVELS, STORE } from '@/content/toolkit';

/* ── Local storage ─────────────────────────────────────────────────────────────── */
export const LS = {
  get<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } },
  set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } },
  del(k: string) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

export interface Game { pts: number; done: Record<string, 1>; badges: Record<string, 1>; streak: number; last: string; faq: Record<string, 1>; reads: number; watched: Record<string, 1>; mb?: number }
const fresh = (): Game => ({ pts: 0, done: {}, badges: {}, streak: 0, last: '', faq: {}, reads: 0, watched: {} });
const clone = (g: Game): Game => ({ ...g, done: { ...g.done }, badges: { ...g.badges }, faq: { ...g.faq }, watched: { ...g.watched } });

/** Today's date in Lagos, as YYYY-MM-DD */
export const lagosToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
export const dayNo = () => { const d = new Date(lagosToday()); return Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 864e5); };
export const challengeToday = () => CHALLENGES[dayNo() % CHALLENGES.length]!;
export const levelOf = (pts: number) => LEVELS.reduce((i, l, j) => (pts >= l[1] ? j : i), 0);

export interface Company { phones: [label: string, tel: string][]; email: string; address: string; instagram: string; youtube: string }

interface Ctx {
  t: Tr;
  game: Game; award: (key: string | null, pts: number, msg: string) => boolean; badge: (id: string) => void; challenge: (type: string) => void; update: (fn: (g: Game) => void) => void; resetGame: () => void;
  toast: (msg: string) => void;
  drawer: boolean; setDrawer: (o: boolean) => void;
  company: Company;
}
const SiteCtx = createContext<Ctx | null>(null);
export const useSite = () => {
  const c = useContext(SiteCtx);
  if (!c) throw new Error('useSite outside SiteProvider');
  return c;
};

/** Sections that earn "explored" points once each: the first path segment */
const EXPLORE = new Set(['about', 'divisions', 'builda', 'geepee', 'leadership', 'catalogue', 'toolkit', 'journal', 'media', 'faq', 'quote', 'contact']);

export function SiteProvider({ company, children }: { company: Company; children: React.ReactNode }) {
  const path = usePathname();
  const [game, setGame] = useState<Game>(fresh);
  // A synchronous copy, so two awards in the same tick cannot both count
  const live = useRef<Game>(game);
  const loaded = useRef(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const [drawer, setDrawer] = useState(false);
  const seq = useRef(0);

  const commit = useCallback((next: Game) => { live.current = next; LS.set(STORE.game, next); setGame(next); }, []);

  const toast = useCallback((msg: string) => {
    const id = ++seq.current;
    setToasts((x) => [...x, { id, msg }]);
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), 3400);
  }, []);

  const award = useCallback((key: string | null, pts: number, msg: string) => {
    const G = clone(live.current);
    if (key) { if (G.done[key]) return false; G.done[key] = 1; }
    const before = levelOf(G.pts);
    G.pts += pts;
    commit(G);
    toast(`+${pts} points: ${msg}`);
    const after = levelOf(G.pts);
    if (after > before) setTimeout(() => toast(`New level: ${LEVELS[after]![0]}`), 900);
    return true;
  }, [commit, toast]);

  const badge = useCallback((id: string) => {
    if (live.current.badges[id]) return;
    const G = clone(live.current);
    G.badges[id] = 1;
    commit(G);
    toast(`Badge earned: ${BADGES.find((b) => b.id === id)?.name ?? id}`);
  }, [commit, toast]);

  const challenge = useCallback((type: string) => {
    if (challengeToday()[0] === type) award(`ch_${lagosToday()}`, 15, 'Daily challenge done');
  }, [award]);

  const update = useCallback((fn: (G: Game) => void) => { const G = clone(live.current); fn(G); commit(G); }, [commit]);
  const resetGame = useCallback(() => commit(fresh()), [commit]);

  /* eslint-disable react-hooks/set-state-in-effect -- progress lives in local storage, which only exists after hydration */
  useEffect(() => {
    const stored = LS.get<Partial<Game>>(STORE.game, {});
    const G: Game = { ...fresh(), ...stored };
    live.current = G;
    setGame(G);
    loaded.current = true;
    const d = lagosToday();
    if (G.last !== d) {
      const next = clone(G);
      next.streak = G.last && new Date(d).getTime() - new Date(G.last).getTime() === 864e5 ? G.streak + 1 : 1;
      next.last = d;
      commit(next);
      award(`v_${d}`, 10 + Math.min(next.streak - 1, 5) * 2, next.streak > 1 ? `${next.streak} day streak` : 'Daily visit');
      if (next.streak >= 3) badge('s3');
      if (next.streak >= 7) badge('s7');
      badge('first');
    }
  }, [award, badge, commit]);

  // Points for exploring each part of the site once; the menu and drawer close on navigation
  useEffect(() => {
    setDrawer(false);
    if (!loaded.current) return;
    const seg = path.split('/')[1] ?? '';
    if (!EXPLORE.has(seg)) return;
    award(`pg_${seg}`, 5, 'Explored a new page');
    if (Object.keys(live.current.done).filter((k) => k.startsWith('pg_')).length >= 6) badge('explorer');
  }, [path, award, badge]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const value = useMemo<Ctx>(() => ({ t: english, game, award, badge, challenge, update, resetGame, toast, drawer, setDrawer, company }),
    [game, award, badge, challenge, update, resetGame, toast, drawer, company]);

  return (
    <SiteCtx.Provider value={value}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map((x) => <div key={x.id} className="toast"><i aria-hidden="true">★</i>{x.msg}</div>)}
      </div>
    </SiteCtx.Provider>
  );
}
