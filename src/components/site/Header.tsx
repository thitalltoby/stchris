'use client';

/* eslint-disable @next/next/no-img-element -- the logo is a small PNG in two variants swapped by CSS */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LEVELS } from '@/content/toolkit';
import { SITE_NAV as NAV } from '@/content/site-nav';
import { ScIcon } from './ScIcon';
import { levelOf, useSite } from './SiteProvider';

const THEME_COOKIE = 'stc_theme';

/** The theme in effect: the visitor's choice if they made one, otherwise the system setting */
function currentTheme(): 'dark' | 'light' {
  const set = document.documentElement.dataset.theme;
  if (set === 'dark' || set === 'light') return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function Header() {
  const { t, game, setDrawer } = useSite();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light' | null>(null);
  const lv = levelOf(game.pts);

  // the menu closes when the page changes (adjusting state during render, as React recommends)
  const [seen, setSeen] = useState(path);
  if (seen !== path) { setSeen(path); setOpen(false); }

  // eslint-disable-next-line react-hooks/set-state-in-effect -- the effective theme is only known in the browser
  useEffect(() => setTheme(currentTheme()), []);

  function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    setTheme(next);
  }

  return (
    <header className="sc-h">
      <div className="w">
        <div className={`nav${open ? ' open' : ''}`}>
          <Link className="logo" href="/" aria-label="St. Chris Global home">
            <img className="lg-l" src="/brand/stchris-logo.png" alt="St. Chris Global" width={175} height={40} />
            <img className="lg-d" src="/brand/stchris-logo-dark.png" alt="St. Chris Global" width={142} height={40} />
          </Link>
          <nav aria-label="Main" id="main-nav">
            {NAV.map(([href, key, en]) => {
              const on = path === href || path.startsWith(`${href}/`);
              return <Link key={href} href={href} aria-current={on ? 'page' : undefined}>{key ? t(key, en) : en}</Link>;
            })}
          </nav>
          <div className="ctl">
            <button type="button" className="ib thm" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <ScIcon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
            </button>
            <button type="button" className="ib xpb" onClick={() => setDrawer(true)} aria-label={`Open my progress: ${LEVELS[lv]![0]}, ${game.pts} points`}>
              <span><ScIcon name="star" size={18} /></span>
              <span><b>{LEVELS[lv]![0]}</b> · {game.pts} pts</span>
            </button>
            <Link className="btn k s" href="/quote">{t('cta_quote', 'Request a quotation')}</Link>
            <button type="button" className="ib burger" aria-label={open ? 'Close menu' : 'Menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
              <ScIcon name={open ? 'x' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
