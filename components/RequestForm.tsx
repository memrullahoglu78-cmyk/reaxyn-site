'use client';
import { useState, type FormEvent, type ReactNode } from 'react';

// Sends a form to /api/request (Cloudflare Pages Function in /functions).
// If that endpoint is not configured yet, the user is shown the email address instead.
export function RequestForm({ kind, email, labels, children, extra, onSent }: {
  kind: 'quote' | 'synthesis' | 'consulting' | 'contact';
  email: string;
  labels: { send: string; sending: string; sent: string; sendError: string };
  children: ReactNode;
  extra?: () => Record<string, unknown>;
  onSent?: () => void;
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind, ...data, ...(extra ? extra() : {}) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      onSent?.();
    } catch {
      setState('error');
    }
  }
  if (state === 'sent') return <p className="notice ok" role="status">{labels.sent}</p>;
  return (
    <form className="form" onSubmit={submit}>
      {children}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn accent" disabled={state === 'sending'}>{state === 'sending' ? labels.sending : labels.send}</button>
      {state === 'error' && <p className="notice err" role="alert">{labels.sendError} <a href={`mailto:${email}`}>{email}</a></p>}
    </form>
  );
}

export function Field({ id, label, type = 'text', required, textarea }: { id: string; label: string; type?: string; required?: boolean; textarea?: boolean }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && ' *'}</label>
      {textarea ? <textarea id={id} name={id} rows={4} required={required} /> : <input id={id} name={id} type={type} required={required} />}
    </div>
  );
}
