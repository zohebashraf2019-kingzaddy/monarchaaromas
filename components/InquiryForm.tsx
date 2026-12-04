'use client';

import { useState, type FormEvent } from 'react';
import { BUSINESS } from '@/lib/catalog';

export interface Field { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date' | 'number'; options?: string[]; required?: boolean; placeholder?: string; full?: boolean }

/**
 * Inquiry form. Sends by opening the customer's email app addressed to Monarcha Aromas
 * (works with zero backend). Swap `submit` for an API route / form service to send directly.
 */
export function InquiryForm({ subject, fields, cta = 'Send inquiry' }: { subject: string; fields: Field[]; cta?: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields.map((f) => `${f.label}: ${String(data.get(f.name) ?? '')}`).join('\n');
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  if (sent) {
    return (
      <div className="rounded-3xl border border-gold/30 bg-white p-10 text-center" role="status">
        <p className="font-serif text-3xl">Thank you ✨</p>
        <p className="mt-2 text-black/60">Your email app should open with your message ready to send. Prefer social? Message us on Instagram or Facebook.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-5 text-sm underline">Send another</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:grid-cols-2 sm:p-10">
      {fields.map((f) => (
        <label key={f.name} className={`block ${f.full || f.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
          <span className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-black/60">{f.label}{f.required && ' *'}</span>
          {f.type === 'textarea' ? (
            <textarea name={f.name} required={f.required} placeholder={f.placeholder} rows={5} className="field" />
          ) : f.type === 'select' ? (
            <select name={f.name} required={f.required} className="field" defaultValue="">
              <option value="" disabled>Select…</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? 'text'} required={f.required} placeholder={f.placeholder} className="field" />
          )}
        </label>
      ))}
      <div className="sm:col-span-2">
        <button type="submit" className="btn-magnetic rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.22em] text-cream">{cta}</button>
        <p className="mt-3 text-xs text-black/45">Or email us directly at <a className="underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
      </div>
    </form>
  );
}
