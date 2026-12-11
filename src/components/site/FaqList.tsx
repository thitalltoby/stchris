'use client';

import { useMemo, useState } from 'react';
import { useSite } from './SiteProvider';

/** The FAQ: category tabs, a search box and expandable answers. Opening five answers earns the FAQ reader badge. */
export function FaqList({ faqs }: { faqs: { id: string; category: string; question: string; answer: string }[] }) {
  const { t, award, badge, challenge, update, game } = useSite();
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const cats = useMemo(() => ['All', ...new Set(faqs.map((f) => f.category))], [faqs]);
  const shown = faqs.filter((f) => (cat === 'All' || f.category === cat) && (!q || `${f.question} ${f.answer}`.toLowerCase().includes(q.toLowerCase())));
  function opened(id: string) {
    challenge('faq');
    if (game.faq[id]) return;
    update((g) => { g.faq[id] = 1; });
    if (Object.keys(game.faq).length + 1 >= 5) { award('faq5', 15, 'FAQ reader'); badge('faq'); }
  }
  return (
    <>
      <div className="w" style={{ marginTop: -30, paddingBottom: 30 }}>
        <label className="sr" htmlFor="fq_s">Search questions</label>
        <input className="fsearch" id="fq_s" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('faq_search', 'Search questions')} />
        <div className="tabs" style={{ marginBottom: 0 }} role="group" aria-label="Question groups">
          {cats.map((c) => <button key={c} type="button" className="tab" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      </div>
      <section style={{ paddingTop: 20, paddingBottom: 0 }}>
        <div className="w">
          <div className="faqs" aria-live="polite">
            {shown.length ? shown.map((f) => (
              <details key={f.id} className="fq" onToggle={(e) => { if (e.currentTarget.open) opened(f.id); }}>
                <summary>{f.question}</summary>
                <div className="a">{f.answer}</div>
              </details>
            )) : <p className="note">No matching questions. Call the team or send a message.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
