'use client';
import { RequestForm, Field } from './RequestForm';
import type { Dict } from '@/lib/i18n';

export function ServiceForm({ kind, d, email }: { kind: 'synthesis' | 'consulting' | 'contact'; d: Dict; email: string }) {
  return (
    <RequestForm kind={kind} email={email} labels={d}>
      <Field id="name" label={d.name} required />
      <Field id="institution" label={d.institution} />
      <Field id="email" label={d.email} type="email" required />
      <Field id="phone" label={d.phone} type="tel" />
      {kind === 'synthesis' && <>
        <Field id="target" label={d.targetMolecule} required />
        <Field id="amount" label={d.amount} required />
        <Field id="purity" label={d.targetPurity} />
        <Field id="deadline" label={d.deadline} />
      </>}
      {kind === 'consulting' && <Field id="topic" label={d.topic} required />}
      <Field id="notes" label={d.notes} textarea required={kind !== 'synthesis'} />
    </RequestForm>
  );
}
