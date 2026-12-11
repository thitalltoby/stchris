'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { addItemAction, removeItemAction } from '@/app/(site)/list/actions';
import type { ListLine } from '@/server/project-list';
import { ScIcon } from './ScIcon';
import { useSite } from './SiteProvider';

export interface CatItem { id: string; name: string; summary: string; icon: string; pic: React.ReactNode }

/** Category cards that add or remove a whole category on the project list, with a bar to send the list */
export function CatalogueGrid({ items, lines: initial }: { items: CatItem[]; lines: ListLine[] }) {
  const { t, award, toast } = useSite();
  const [lines, setLines] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);
  const [, start] = useTransition();
  const lineFor = (name: string) => lines.find((l) => !l.productId && l.label.toLowerCase() === name.toLowerCase());

  function toggle(c: CatItem) {
    const line = lineFor(c.name);
    setBusy(c.id);
    start(async () => {
      const r = line ? await removeItemAction(line.id) : await addItemAction({ label: c.name, unit: 'each', quantity: 1 });
      setBusy(null);
      if (!r.ok) { toast(r.error); return; }
      setLines(r.view.lines);
      if (!line) { award('add', 5, 'Added to your list'); toast('Added to your project list'); }
    });
  }

  return (
    <>
      <div className="cat">
        {items.map((c) => {
          const on = !!lineFor(c.name);
          return (
            <div className="c" key={c.id}>
              <div className={`pic${c.pic ? '' : ' mini'}`}>{c.pic ?? <ScIcon name={c.icon} size={34} />}</div>
              <h2>{c.name}</h2>
              <p>{c.summary}</p>
              <button type="button" className={on ? 'in' : ''} aria-pressed={on} disabled={busy === c.id} onClick={() => toggle(c)}>
                {on ? t('on_list', 'On your list') : t('add_list', 'Add to list')}<span className="sr">: {c.name}</span>
              </button>
            </div>
          );
        })}
      </div>
      {lines.length > 0 && (
        <div className="bar">
          <div>
            <span role="status">{lines.length} {t('n_list', 'on your list')}</span>
            <Link className="btn o s" href="/quote">{t('review_send', 'Review and send')}</Link>
          </div>
        </div>
      )}
    </>
  );
}
