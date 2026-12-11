'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { addItemAction } from '@/app/(site)/list/actions';
import { useSite } from './SiteProvider';

/** Adds a line to the project list (on the server), then opens the quotation form */
export function AddAndGo({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  const router = useRouter();
  const { award, toast } = useSite();
  const [pending, start] = useTransition();
  return (
    <button type="button" className={className} disabled={pending} onClick={() => start(async () => {
      const r = await addItemAction({ label, unit: 'each', quantity: 1 });
      if (!r.ok) { toast(r.error); return; }
      award('add', 5, 'Added to your list');
      router.push('/quote');
    })}>{pending ? 'Adding…' : children}</button>
  );
}
