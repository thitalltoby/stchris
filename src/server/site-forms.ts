import 'server-only';
import { db } from './db';
import { getSessionUser } from './session';
import type { FieldDef } from '@/lib/validation';
import type { FormService, Customer } from '@/components/site/RequestForm';

/** A request type and its questions, for the quotation and contact forms. Null when staff have hidden it. */
export async function getFormService(slug: string): Promise<FormService | null> {
  const s = await db.service.findFirst({ where: { slug, visible: true }, include: { fields: { orderBy: { sortOrder: 'asc' } } } });
  if (!s) return null;
  return {
    id: s.id, slug: s.slug, name: s.name, acceptsItems: s.acceptsItems,
    fields: s.fields.map((f): FieldDef => ({ key: f.key, label: f.label, type: f.type as FieldDef['type'], required: f.required, options: Array.isArray(f.options) ? (f.options as string[]) : null, unit: f.unit, helpText: f.helpText, placeholder: f.placeholder, section: f.section })),
  };
}

/** Name, email and phone of a signed-in customer, to fill the form in */
export async function getCustomerPrefill(): Promise<Customer | null> {
  const user = await getSessionUser();
  if (!user || user.role !== 'CUSTOMER') return null;
  const contact = await db.contact.findFirst({ where: { userId: user.id } });
  return { name: user.name, email: user.email, phone: contact?.phone ?? '' };
}
