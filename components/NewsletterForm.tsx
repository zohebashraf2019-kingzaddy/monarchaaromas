'use client';

import { useState, type FormEvent } from 'react';

/**
 * Newsletter signup. DEMO: stores the email locally and reveals the welcome code.
 * To go live, POST to your email platform (e.g. Square Marketing, Mailchimp, Klaviyo) in `submit`.
 */
export function NewsletterForm({ dark = false, onDone }: { dark?: boolean; onDone?: () => void }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    try { window.localStorage.setItem('ma_subscribed', email); } catch { /* ignore */ }
    setDone(true);
    onDone?.();
  };
  if (done) {
    return (
      <div className={`rounded-2xl border p-5 ${dark ? 'border-champagne/30' : 'border-gold/30 bg-white'}`} role="status">
        <p className="font-serif text-xl">Welcome to Monarcha ✨</p>
        <p className={`mt-1 text-sm ${dark ? 'text-cream/70' : 'text-black/60'}`}>Use code <strong className="tracking-widest text-gold">WELCOME10</strong> for 10% off your first order.</p>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <label className="sr-only" htmlFor={dark ? 'nl-footer' : 'nl-pop'}>Email address</label>
      <input id={dark ? 'nl-footer' : 'nl-pop'} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className={`flex-1 rounded-full border px-5 py-3.5 text-sm outline-none ${dark ? 'border-cream/20 bg-white/5 text-cream placeholder:text-cream/40 focus:border-champagne' : 'border-black/15 bg-white focus:border-ink'}`} />
      <button type="submit" className={`rounded-full px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] transition ${dark ? 'bg-champagne text-ink hover:bg-cream' : 'bg-ink text-cream hover:bg-gold'}`}>Subscribe</button>
    </form>
  );
}
