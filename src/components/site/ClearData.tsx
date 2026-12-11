'use client';

import { useEffect, useState } from 'react';
import { STORE } from '@/content/toolkit';
import { LS, useSite } from './SiteProvider';

/** Erases what this site keeps in the browser: points and badges, planner ticks, sent references and the light or dark choice */
export function ClearData() {
  const { resetGame } = useSite();
  const [state, setState] = useState<'idle' | 'armed' | 'done'>('idle');
  useEffect(() => {
    if (state !== 'armed') return;
    const id = setTimeout(() => setState('idle'), 3500);
    return () => clearTimeout(id);
  }, [state]);
  function click() {
    if (state !== 'armed') { setState('armed'); return; }
    Object.values(STORE).forEach((k) => LS.del(k));
    document.cookie = 'stc_theme=; path=/; max-age=0; samesite=lax';
    delete document.documentElement.dataset.theme;
    resetGame();
    setState('done');
  }
  return <button type="button" className="btn g s" onClick={click} aria-live="polite">{state === 'armed' ? 'Click again to confirm' : state === 'done' ? 'Cleared' : 'Clear my data on this device'}</button>;
}
