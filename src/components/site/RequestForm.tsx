'use client';

import Link from 'next/link';
import { useRef, useState, useTransition } from 'react';
import { removeItemAction } from '@/app/(site)/list/actions';
import type { FieldDef } from '@/lib/validation';
import type { ListLine } from '@/server/project-list';
import { STORE } from '@/content/toolkit';
import { ScIcon } from './ScIcon';
import { LS, useSite } from './SiteProvider';
import type { SentRef } from './Toolkit';

export interface FormService { id: string; slug: string; name: string; acceptsItems: boolean; fields: FieldDef[] }
export interface Customer { name: string; email: string; phone: string }

const uuid = () => { try { return crypto.randomUUID(); } catch { return `k${Date.now()}${Math.random().toString(36).slice(2)}`; } };
const fmtQty = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, ''));

/**
 * The quotation and contact forms in the 2026 design. Sends to the same endpoint as the guided request form
 * (/api/requests), so validation, references, emails, routing and the staff console all work as before.
 * The questions after "About you" come from the request type's own fields (Console → Ways to buy).
 */
export function RequestForm({ service, lines: initial = [], prefill, kind, submitLabel, consentText }: {
  service: FormService; lines?: ListLine[]; prefill: Customer | null; kind: string; submitLabel: string; consentText: string;
}) {
  const { t, award, badge, toast } = useSite();
  const [lines, setLines] = useState(initial);
  const [c, setC] = useState<Customer>(prefill ?? { name: '', email: '', phone: '' });
  const [details, setDetails] = useState<Record<string, string | boolean>>({});
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ ref: string; url: string } | null>(null);
  const [, start] = useTransition();
  const key = useRef(uuid());
  const box = useRef<HTMLDivElement>(null);

  const err = (k: string) => errors[k] ? <p className="err" id={`${k}-err`}>{errors[k]}</p> : null;
  const aria = (k: string) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${k}-err` } : {});
  const focusError = () => setTimeout(() => (box.current?.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus(), 30);

  function remove(id: string) {
    start(async () => {
      const r = await removeItemAction(id);
      if (r.ok) setLines(r.view.lines); else toast(r.error);
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const local: Record<string, string> = {};
    if (c.name.trim().length < 2) local['customer.name'] = 'Enter your full name.';
    if (c.phone.trim().length < 6) local['customer.phone'] = 'Enter a phone number we can reach you on.';
    if (!/^\S+@\S+\.\S+$/.test(c.email.trim())) local['customer.email'] = 'Enter a valid email address, so we can send your reference and quotation.';
    for (const f of service.fields) {
      const v = details[f.key];
      if (f.required && (v === undefined || v === '' || v === false)) local[`details.${f.key}`] = `${f.label} is required.`;
    }
    if (service.acceptsItems && lines.length === 0 && !String(details.notes ?? '').trim()) local.items = 'Add something to your list from the catalogue or the toolkit, or describe what you need in the details box.';
    if (!consent) local.consent = 'Please confirm you agree to the Privacy Policy.';
    if (Object.keys(local).length) { setErrors(local); setBanner('Some answers need attention.'); focusError(); return; }

    setBusy(true); setBanner(null); setErrors({});
    // A list with no lines but a description goes as one free-text line, so it can still be quoted
    const items = !service.acceptsItems ? [] : lines.length
      ? lines.map((l) => ({ productId: l.productId, variantId: l.variantId, label: l.label, unit: l.unit, quantity: l.quantity, note: l.note ?? '' }))
      : [{ productId: null, variantId: null, label: 'As described in the details', unit: 'each', quantity: 1, note: '' }];
    const fd = new FormData();
    fd.set('payload', JSON.stringify({ serviceId: service.id, details, recurrence: 'ONE_OFF', items, customer: { name: c.name, email: c.email, phone: c.phone, companyName: '', jobTitle: '' }, idempotencyKey: key.current, website, consent: true, messaging: { sms: false, whatsapp: false } }));
    try {
      const res = await fetch('/api/requests', { method: 'POST', body: fd });
      const r = (await res.json().catch(() => ({ ok: false }))) as { ok: boolean; reference?: string; redirect?: string; error?: string; fields?: Record<string, string> };
      if (!r.ok || !r.reference || !r.redirect) {
        setBanner(r.error ?? 'Something went wrong. Please try again.');
        if (r.fields) { setErrors(r.fields); focusError(); }
        setBusy(false);
        return;
      }
      const sent: SentRef = { ref: r.reference, kind, ts: Date.now(), url: r.redirect, lines: service.acceptsItems ? lines.length : undefined };
      LS.set(STORE.refs, [sent, ...LS.get<SentRef[]>(STORE.refs, []).filter((x) => x.ref !== sent.ref)].slice(0, 30));
      setDone({ ref: r.reference, url: r.redirect });
      if (service.acceptsItems) { award('quote', 50, 'Project list sent'); badge('quote'); setLines([]); } else award('enq', 10, 'Message sent');
      box.current?.scrollIntoView({ block: 'start' });
    } catch {
      setBanner('We could not reach the server. Your answers are still here: check your connection and try again.');
    }
    setBusy(false);
  }

  function again() {
    key.current = uuid();
    setDetails({}); setConsent(false); setDone(null); setErrors({});
  }

  if (done) {
    return (
      <div className="ok" ref={box} role="status">
        <span className="tag2">Reference</span>
        <div className="ref">{done.ref}</div>
        <p>{service.acceptsItems ? t('q_ok', 'Your project list is recorded under this reference.') : 'Your message is recorded under this reference.'}</p>
        <p className="note">The St. Chris team has it and will reply by email. A confirmation is on its way to {c.email}. Quote this reference whenever you call us about it.</p>
        <div className="row" style={{ marginTop: 20 }}>
          <Link className="btn k s" href={done.url}>View the request</Link>
          <button type="button" className="btn g s" style={{ background: 'var(--wh)' }} onClick={again}>{service.acceptsItems ? t('q_again', 'Start another list') : 'Send another message'}</button>
        </div>
      </div>
    );
  }

  const short = service.fields.filter((f) => f.type !== 'TEXTAREA' && f.type !== 'BOOLEAN');
  const long = service.fields.filter((f) => f.type === 'TEXTAREA' || f.type === 'BOOLEAN');
  const pairs: FieldDef[][] = [];
  for (let i = 0; i < short.length; i += 2) pairs.push(short.slice(i, i + 2));

  function input(f: FieldDef) {
    const id = `d_${f.key}`, k = `details.${f.key}`, v = details[f.key];
    const set = (x: string | boolean) => setDetails({ ...details, [f.key]: x });
    const label = <label htmlFor={id}>{f.label}{f.unit ? ` (${f.unit})` : ''}{!f.required && f.type !== 'BOOLEAN' ? ' (optional)' : ''}</label>;
    if (f.type === 'BOOLEAN') return <div key={f.key}><label className="chk"><input type="checkbox" id={id} checked={!!v} onChange={(e) => set(e.target.checked)} {...aria(k)} /><span>{f.label}</span></label>{err(k)}</div>;
    if (f.type === 'TEXTAREA') return <div key={f.key}>{label}<textarea id={id} value={String(v ?? '')} placeholder={f.placeholder ?? undefined} onChange={(e) => set(e.target.value)} maxLength={4000} {...aria(k)} />{f.helpText && <p className="note" style={{ marginTop: 6 }}>{f.helpText}</p>}{err(k)}</div>;
    if (f.type === 'SELECT') return <div key={f.key}>{label}<select id={id} value={String(v ?? '')} onChange={(e) => set(e.target.value)} {...aria(k)}><option value="">Choose…</option>{(f.options ?? []).map((o) => <option key={o}>{o}</option>)}</select>{err(k)}</div>;
    return <div key={f.key}>{label}<input id={id} type={f.type === 'DATE' ? 'date' : 'text'} inputMode={f.type === 'NUMBER' ? 'decimal' : undefined} value={String(v ?? '')} placeholder={f.placeholder ?? undefined} onChange={(e) => set(e.target.value)} maxLength={500} {...aria(k)} />{f.helpText && <p className="note" style={{ marginTop: 6 }}>{f.helpText}</p>}{err(k)}</div>;
  }

  return (
    <div ref={box}>
      <form onSubmit={submit} noValidate>
        {banner && <p className="alert-box" role="alert">{banner}</p>}
        {service.acceptsItems && (
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 7 }}>{t('q_list', 'On your list')}</p>
            <div className="chips">
              {lines.map((l) => (
                <span className="chip" key={l.id}>{l.label}{l.quantity !== 1 ? ` × ${fmtQty(l.quantity)}${l.unit !== 'each' ? ` ${l.unit}` : ''}` : ''}
                  <button type="button" onClick={() => remove(l.id)} aria-label={`Remove ${l.label}`}>×</button>
                </span>
              ))}
            </div>
            {lines.length === 0
              ? <p className="note">Nothing yet. <Link href="/catalogue">Browse the catalogue</Link> or describe what you need below.</p>
              : <p className="note"><Link href="/list">Change quantities or add notes</Link></p>}
            {err('items')}
          </div>
        )}
        <div className="f2">
          <div><label htmlFor="qn">{t('q_name', 'Full name')}</label><input id="qn" autoComplete="name" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} maxLength={120} {...aria('customer.name')} />{err('customer.name')}</div>
          <div><label htmlFor="qp">{t('q_phone', 'Phone')}</label><input id="qp" inputMode="tel" autoComplete="tel" value={c.phone} onChange={(e) => setC({ ...c, phone: e.target.value })} maxLength={40} {...aria('customer.phone')} />{err('customer.phone')}</div>
        </div>
        <div><label htmlFor="qe">Email</label><input id="qe" type="email" autoComplete="email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} maxLength={200} {...aria('customer.email')} />{err('customer.email')}</div>
        {pairs.map((p) => p.length === 2 ? <div className="f2" key={p[0]!.key}>{p.map(input)}</div> : input(p[0]!))}
        {long.map(input)}
        <div style={{ position: 'absolute', left: -9999 }} aria-hidden="true"><label htmlFor="q_web">Website</label><input id="q_web" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></div>
        <div>
          <label className="chk"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} {...aria('consent')} /><span>{consentText} <Link href="/privacy">{t('foot_priv', 'Privacy Policy')}</Link>.</span></label>
          {err('consent')}
        </div>
        <button className="btn k" type="submit" style={{ justifySelf: 'start' }} disabled={busy}>{busy ? 'Sending…' : <>{submitLabel}<ScIcon name="arrow" size={18} /></>}</button>
      </form>
    </div>
  );
}
