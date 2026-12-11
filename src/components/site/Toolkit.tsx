'use client';

import Link from 'next/link';
import { Children, useEffect, useState, useTransition } from 'react';
import { addItemAction } from '@/app/(site)/list/actions';
import { MATCH_TILES, PLANS, QUIZ, STORE, STYLE_QUESTIONS, STYLE_RESULTS } from '@/content/toolkit';
import { ScIcon } from './ScIcon';
import { LS, useSite } from './SiteProvider';

const fmt = (n: number) => n.toLocaleString('en-NG');

/** Adds a line to the project list and confirms it, without leaving the tool */
function useAdd() {
  const { award, toast } = useSite();
  const [pending, start] = useTransition();
  const add = (label: string) => start(async () => {
    const r = await addItemAction({ label, unit: 'each', quantity: 1 });
    if (!r.ok) { toast(r.error); return; }
    award('add', 5, 'Added to your list');
    toast('Added to your project list');
  });
  return { add, pending };
}

function Result({ children }: { children?: React.ReactNode }) {
  const { t } = useSite();
  const empty = Children.toArray(children).length === 0;
  return <div className="res" aria-live="polite">{empty ? <small>{t('r_wait', 'Your result appears here.')}</small> : children}</div>;
}

function Tank() {
  const { t, award, badge, challenge } = useSite();
  const { add, pending } = useAdd();
  const [v, setV] = useState({ p: '5', l: '120', d: '2', x: '0' });
  const [res, setRes] = useState<{ L: number; p: number; l: number; d: number; x: number } | null | 'bad'>(null);
  function calc() {
    const p = Number(v.p), l = Number(v.l), d = Number(v.d), x = Number(v.x);
    if (!(p > 0 && l > 0 && d > 0)) { setRes('bad'); return; }
    setRes({ L: Math.ceil((p * l * d * (1 + x)) / 50) * 50, p, l, d, x });
    award('c_tank', 20, 'Tank calculator'); badge('water'); challenge('tank');
  }
  return (
    <div className="tool">
      <div className="box">
        <h2 className="h3">{t('tab_tank', 'Water tank sizing')}</h2>
        <p style={{ marginBottom: 22 }}>{t('tank_p', 'Estimate how much storage your household or business needs.')}</p>
        <form onSubmit={(e) => { e.preventDefault(); calc(); }}>
          <div className="f2">
            <div><label htmlFor="k_p">{t('l_people', 'People using the water')}</label><input id="k_p" type="number" min={1} inputMode="numeric" value={v.p} onChange={(e) => setV({ ...v, p: e.target.value })} /></div>
            <div><label htmlFor="k_l">{t('l_litres', 'Litres per person per day')}</label><input id="k_l" type="number" min={20} inputMode="numeric" value={v.l} onChange={(e) => setV({ ...v, l: e.target.value })} /></div>
          </div>
          <div className="f2">
            <div><label htmlFor="k_d">{t('l_days', 'Days of reserve')}</label><input id="k_d" type="number" min={1} inputMode="numeric" value={v.d} onChange={(e) => setV({ ...v, d: e.target.value })} /></div>
            <div><label htmlFor="k_x">{t('l_extra', 'Extra use')}</label>
              <select id="k_x" value={v.x} onChange={(e) => setV({ ...v, x: e.target.value })}>
                <option value="0">None</option><option value="0.2">Garden, car wash or small shop (+20%)</option><option value="0.5">Guest house or heavy use (+50%)</option>
              </select>
            </div>
          </div>
          <button className="btn o" type="submit">{t('b_calc', 'Calculate')}</button>
        </form>
        <p className="note">{t('tank_note', '120 litres per person per day is a common planning figure. Change it to match your own use.')}</p>
      </div>
      <Result>
        {res === 'bad' && <small>Enter people, litres and days greater than zero.</small>}
        {res && res !== 'bad' && (
          <>
            <small>You need about</small>
            <div className="big">{fmt(res.L)}<em>litres</em></div>
            <small>{res.p} people x {res.l} L x {res.d} days{res.x ? ` plus ${Math.round(res.x * 100)}% extra` : ''}. Ask for the next standard size above this figure. Sizes, price and delivery come in your written quotation.</small>
            <button type="button" className="btn o s" disabled={pending} onClick={() => add(`Water storage tank, GeePee (about ${fmt(res.L)} litres needed)`)}>Add a tank to my list</button>
          </>
        )}
      </Result>
    </div>
  );
}

const tileArea = (s: string) => { const [a, b] = s.split('x').map(Number); return (a! * b!) / 1e4; };

function Tile() {
  const { t, award, badge, challenge } = useSite();
  const { add, pending } = useAdd();
  const [v, setV] = useState({ l: '3', w: '2.5', s: '60x60', a: '0.10' });
  const [res, setRes] = useState<{ n: number; A: number; s: string; w: number } | null | 'bad'>(null);
  function calc() {
    const L = Number(v.l), W = Number(v.w), w = Number(v.a);
    if (!(L > 0 && W > 0)) { setRes('bad'); return; }
    const A = L * W;
    setRes({ n: Math.ceil((A / tileArea(v.s)) * (1 + w)), A, s: v.s.replace('x', ' x '), w });
    award('c_tile', 20, 'Tile estimator'); badge('tile'); challenge('tile');
  }
  return (
    <div className="tool">
      <div className="box">
        <h2 className="h3">{t('tab_tile', 'Tile estimator')}</h2>
        <p style={{ marginBottom: 22 }}>{t('tile_p', 'Count tiles for a floor, with an allowance for cuts and breakages.')}</p>
        <form onSubmit={(e) => { e.preventDefault(); calc(); }}>
          <div className="f2">
            <div><label htmlFor="t_l">{t('l_len', 'Room length (m)')}</label><input id="t_l" type="number" min={0.5} step={0.1} inputMode="decimal" value={v.l} onChange={(e) => setV({ ...v, l: e.target.value })} /></div>
            <div><label htmlFor="t_w">{t('l_wid', 'Room width (m)')}</label><input id="t_w" type="number" min={0.5} step={0.1} inputMode="decimal" value={v.w} onChange={(e) => setV({ ...v, w: e.target.value })} /></div>
          </div>
          <div className="f2">
            <div><label htmlFor="t_s">{t('l_size', 'Tile size')}</label>
              <select id="t_s" value={v.s} onChange={(e) => setV({ ...v, s: e.target.value })}>
                {['30x30', '40x40', '60x60', '30x60', '60x120'].map((s) => <option key={s} value={s}>{s.replace('x', ' x ')} cm</option>)}
              </select>
            </div>
            <div><label htmlFor="t_a">{t('l_waste', 'Layout')}</label>
              <select id="t_a" value={v.a} onChange={(e) => setV({ ...v, a: e.target.value })}><option value="0.10">Straight lay (+10%)</option><option value="0.15">Diagonal or patterned (+15%)</option></select>
            </div>
          </div>
          <button className="btn o" type="submit">{t('b_calc', 'Calculate')}</button>
        </form>
        <p className="note">{t('tile_note', 'Floor area only. Add wall areas separately, and confirm tile sizes and box counts in your quotation.')}</p>
      </div>
      <Result>
        {res === 'bad' && <small>Enter a length and width greater than zero.</small>}
        {res && res !== 'bad' && (
          <>
            <small>You need about</small>
            <div className="big">{res.n}<em>tiles</em></div>
            <small>Floor area {res.A.toFixed(1)} sq m at {res.s} cm, with {Math.round(res.w * 100)}% allowance. Keep a few spare for repairs, and confirm box counts in your quotation.</small>
            <button type="button" className="btn o s" disabled={pending} onClick={() => add(`Ceramic and porcelain tiles (${res.n} tiles, ${res.s} cm, ${res.A.toFixed(1)} sq m)`)}>Add tiles to my list</button>
          </>
        )}
      </Result>
    </div>
  );
}

function Quiz() {
  const { award, badge, challenge } = useSite();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  function choose(j: number) {
    if (picked !== null) return;
    setPicked(j);
    if (j === QUIZ[i]![2]) { setScore(score + 1); award(`qz${i}`, 10, 'Correct answer'); }
  }
  function next() {
    const n = i + 1;
    setI(n); setPicked(null);
    if (n >= QUIZ.length) { if (score === QUIZ.length) badge('quiz'); challenge('quiz'); }
  }
  if (i >= QUIZ.length) {
    return (
      <div className="tool full"><div className="box">
        <h2 className="h3">Quiz complete</h2>
        <div style={{ fontSize: 56, fontWeight: 700, margin: '14px 0' }}>{score} / {QUIZ.length}</div>
        <p>{score === QUIZ.length ? 'Perfect score. Quiz Master badge earned.' : 'Try again to improve your score. Each question earns points once.'}</p>
        <div className="row" style={{ marginTop: 20 }}>
          <button type="button" className="btn k" onClick={() => { setI(0); setScore(0); setPicked(null); }}>Play again</button>
          <Link className="btn g" href="/quote">Request a quotation</Link>
        </div>
      </div></div>
    );
  }
  const q = QUIZ[i]!;
  return (
    <div className="tool full"><div className="box">
      <small className="note">Question {i + 1} of {QUIZ.length}</small>
      <div className="prog" style={{ margin: '10px 0 20px' }}><i style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>
      <h2 className="h3">{q[0]}</h2>
      {q[1].map((o, j) => (
        <button key={o} type="button" className={`q-opt${picked !== null && j === q[2] ? ' right' : picked === j ? ' wrong' : ''}`} disabled={picked !== null} onClick={() => choose(j)}>
          {o}{picked !== null && j === q[2] && <span className="sr"> (correct answer)</span>}
        </button>
      ))}
      {picked !== null && (
        <>
          <p className="note" role="status">{picked === q[2] ? 'Correct. ' : 'Not quite. '}{q[3]}</p>
          <button type="button" className="btn k s" style={{ marginTop: 16 }} onClick={next}>{i + 1 < QUIZ.length ? 'Next question' : 'See score'}</button>
        </>
      )}
    </div></div>
  );
}

function Planner() {
  const { t, award, badge, challenge } = useSite();
  const [pl, setPl] = useState('bath');
  const [state, setState] = useState<Record<string, number[]>>({});
  // eslint-disable-next-line react-hooks/set-state-in-effect -- ticks are saved in local storage, read after hydration
  useEffect(() => setState(LS.get(STORE.plan, {})), []);
  const steps = PLANS[pl]![1], done = state[pl] ?? [];
  function tick(i: number) {
    const d = [...done], k = d.indexOf(i);
    if (k > -1) d.splice(k, 1);
    else { d.push(i); award(`pl_${pl}${i}`, 2, 'Step ticked'); challenge('plan'); }
    const next = { ...state, [pl]: d };
    setState(next); LS.set(STORE.plan, next);
    if (d.length === steps.length) { award(`plc_${pl}`, 30, `${PLANS[pl]![0]} checklist complete`); badge('plan'); }
  }
  return (
    <div className="tool full"><div className="box">
      <h2 className="h3">{t('tab_plan', 'Project planner')}</h2>
      <p style={{ marginBottom: 18 }}>{t('plan_p', 'Choose a project and tick off the steps. Your progress is saved on this device.')}</p>
      <div className="tabs" style={{ margin: '0 0 14px' }}>
        {Object.entries(PLANS).map(([k, [name]]) => <button key={k} type="button" className="tab" aria-pressed={k === pl} style={{ background: k === pl ? undefined : 'var(--wh)' }} onClick={() => setPl(k)}>{name}</button>)}
      </div>
      <div className="prog"><i style={{ width: `${(done.length / steps.length) * 100}%` }} /></div>
      <p className="note" role="status">{done.length} of {steps.length} steps done</p>
      <ul className="ckl">
        {steps.map((s, i) => (
          <li key={s}><button type="button" aria-pressed={done.includes(i)} onClick={() => tick(i)}><span className="bx">{done.includes(i) && <ScIcon name="check" size={15} />}</span><span className="tx">{s}</span></button></li>
        ))}
      </ul>
    </div></div>
  );
}

function Style({ categories }: { categories: Record<string, string> }) {
  const { award, badge, challenge } = useSite();
  const { add } = useAdd();
  const [i, setI] = useState(0);
  const [score, setScore] = useState([0, 0, 0, 0]);
  function pick(j: number) {
    const s = [...score]; s[j]!++;
    setScore(s); setI(i + 1);
    if (i + 1 >= STYLE_QUESTIONS.length) { award('style', 15, 'Style found'); badge('style'); challenge('style'); }
  }
  if (i >= STYLE_QUESTIONS.length) {
    const r = STYLE_RESULTS[score.indexOf(Math.max(...score))]!;
    return (
      <div className="tool full"><div className="box">
        <small className="note">Your result</small>
        <h2 style={{ fontSize: 40, margin: '8px 0' }}>{r[0]}</h2>
        <p>{r[1]}</p>
        <p className="note">Categories to look at first (tap to add to your list):</p>
        <div className="row" style={{ marginTop: 12 }}>{r[2].filter((s) => categories[s]).map((s) => <button key={s} type="button" className="btn g s" style={{ background: 'var(--wh)' }} onClick={() => add(categories[s]!)}>{categories[s]}</button>)}</div>
        <div className="row" style={{ marginTop: 22 }}>
          <button type="button" className="btn k" onClick={() => { setI(0); setScore([0, 0, 0, 0]); }}>Play again</button>
          <Link className="btn o" href="/quote">Request a quotation</Link>
        </div>
      </div></div>
    );
  }
  return (
    <div className="tool full"><div className="box">
      <small className="note">Question {i + 1} of {STYLE_QUESTIONS.length}</small>
      <div className="prog" style={{ margin: '10px 0 20px' }}><i style={{ width: `${(i / STYLE_QUESTIONS.length) * 100}%` }} /></div>
      <h2 className="h3">{STYLE_QUESTIONS[i]![0]}</h2>
      {STYLE_QUESTIONS[i]![1].map((o, j) => <button key={o} type="button" className="sopt" onClick={() => pick(j)}>{o}</button>)}
    </div></div>
  );
}

function shuffled() {
  const d = [...MATCH_TILES.keys(), ...MATCH_TILES.keys()];
  for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j]!, d[i]!]; }
  return d;
}

function Match() {
  const { game, award, badge, challenge, update } = useSite();
  const [deck, setDeck] = useState<number[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const reset = () => { setDeck(shuffled()); setOpen([]); setMatched(new Set()); setMoves(0); setLocked(false); };
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the shuffle must happen in the browser so server and client markup agree
  useEffect(reset, []);
  function flip(i: number) {
    if (locked || open.includes(i) || matched.has(i)) return;
    const o = [...open, i];
    setOpen(o);
    if (o.length < 2) return;
    const m = moves + 1;
    setMoves(m);
    const [a, b] = o as [number, number];
    if (deck[a] === deck[b]) {
      const done = new Set(matched); done.add(a); done.add(b);
      setMatched(done); setOpen([]);
      if (done.size === deck.length) {
        if (!game.mb || m < game.mb) update((g) => { g.mb = m; });
        award('match', 25, 'Tile Match complete'); badge('match'); challenge('match');
      }
    } else {
      setLocked(true);
      setTimeout(() => { setOpen([]); setLocked(false); }, 750);
    }
  }
  return (
    <div className="tool full"><div className="box">
      <h2 className="h3">Tile Match</h2>
      <p style={{ marginBottom: 18 }}>Find all eight pairs in as few moves as you can. Finish once to earn points and the Match Maker badge.</p>
      <div className="row" style={{ alignItems: 'center', marginBottom: 16 }}>
        <span className="tag2" role="status">Moves {moves}{deck.length > 0 && matched.size === deck.length ? ', all pairs found' : ''}</span>
        <span className="tag2">{game.mb ? `Best ${game.mb} moves` : 'No best yet'}</span>
        <button type="button" className="btn g s" style={{ background: 'var(--wh)' }} onClick={reset}>New game</button>
      </div>
      <div className="mgrid">
        {deck.map((face, i) => {
          const shown = open.includes(i) || matched.has(i);
          return (
            <button key={i} type="button" className={`mc${matched.has(i) ? ' m' : shown ? ' f' : ''}`} aria-label={`Tile ${i + 1}${shown ? `, pattern ${face + 1}` : ''}${matched.has(i) ? ', matched' : ''}`} onClick={() => flip(i)}>
              {shown ? <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: MATCH_TILES[face]! }} /> : '?'}
            </button>
          );
        })}
      </div>
    </div></div>
  );
}

export interface SentRef { ref: string; kind: string; ts: number; url: string; lines?: number }

function Track() {
  const { t, award } = useSite();
  const [q, setQ] = useState('');
  const [res, setRes] = useState<SentRef | 'none' | null>(null);
  function find() {
    const v = q.trim().toUpperCase();
    if (!v) { setRes(null); return; }
    const hit = LS.get<SentRef[]>(STORE.refs, []).find((x) => x.ref === v);
    setRes(hit ?? 'none');
    if (hit) award('track', 5, 'Request tracked');
  }
  return (
    <div className="tool">
      <div className="box">
        <h2 className="h3">{t('tab_track', 'Track a request')}</h2>
        <p style={{ marginBottom: 22 }}>{t('track_p', 'Enter the reference you received when you sent a project list or enquiry.')}</p>
        <form onSubmit={(e) => { e.preventDefault(); find(); }}>
          <div><label htmlFor="r_in">{t('l_ref', 'Reference')}</label><input id="r_in" placeholder="SCG-2026-00012" style={{ textTransform: 'uppercase' }} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" /></div>
          <button className="btn o" type="submit">{t('b_find', 'Find')}</button>
        </form>
        <p className="note">Requests sent from this device are remembered here. For the full history, sign in to <Link href="/portal">your portal</Link> with the email you used, or call the team and quote your reference.</p>
      </div>
      <Result>
        {res === 'none' && <><div className="big" style={{ fontSize: 30 }}>Not found</div><small>No request with that reference was sent from this device. If you sent it from another device or by phone, sign in to <Link href="/portal">your portal</Link> or call the team and quote your reference.</small></>}
        {res && res !== 'none' && (
          <>
            <small>{res.kind}</small>
            <div className="big" style={{ fontSize: 34 }}>{res.ref}</div>
            <small>Sent {new Date(res.ts).toLocaleString('en-NG', { timeZone: 'Africa/Lagos', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} (Lagos time){res.lines ? `, ${res.lines} item(s) on the list` : ''}. The St. Chris team has it and will reply by email.</small>
            <Link className="btn o s" href={res.url}>View the request</Link>
          </>
        )}
      </Result>
    </div>
  );
}

export function Toolkit({ tool, categories }: { tool: string; categories: Record<string, string> }) {
  switch (tool) {
    case 'tile': return <Tile />;
    case 'quiz': return <Quiz />;
    case 'plan': return <Planner />;
    case 'style': return <Style categories={categories} />;
    case 'match': return <Match />;
    case 'track': return <Track />;
    default: return <Tank />;
  }
}
