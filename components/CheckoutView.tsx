'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { BUSINESS, FREE_SHIPPING_MIN, money } from '@/lib/catalog';
import { PROMOS } from '@/lib/promos';
import { lineInfo, useStore } from './StoreProvider';
import { BottleTile } from './BottleTile';
import { CheckIcon, MinusIcon, PinIcon, PlusIcon, TruckIcon } from './Icons';

export function CartSummary({ editable = true }: { editable?: boolean }) {
  const s = useStore();
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-8">
      <p className="font-serif text-2xl">Order summary</p>
      <ul className="mt-4 divide-y divide-black/5">
        {s.lines.map((l) => {
          const { f, size } = lineInfo(l);
          if (!f) return null;
          return (
            <li key={`${l.slug}-${l.sizeId}`} className="flex items-center gap-4 py-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-bone">
                {f.image ? <Image src={f.image} alt="" fill sizes="64px" className="object-cover" /> : <BottleTile f={f} />}
                <span className="absolute -right-0 -top-0 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-cream">{l.qty}</span>
              </div>
              <div className="flex-1 text-sm">
                <p className="font-serif text-base leading-tight">{f.inspiredBy}</p>
                <p className="text-black/50">{size.label} {size.format}</p>
                {editable && (
                  <div className="mt-1 flex items-center gap-1">
                    <button type="button" aria-label="Decrease" onClick={() => s.setQty(l.slug, l.sizeId, l.qty - 1)} className="rounded-full border border-black/15 p-1"><MinusIcon size={10} /></button>
                    <button type="button" aria-label="Increase" onClick={() => s.setQty(l.slug, l.sizeId, l.qty + 1)} className="rounded-full border border-black/15 p-1"><PlusIcon size={10} /></button>
                    <button type="button" onClick={() => s.remove(l.slug, l.sizeId)} className="ml-2 text-xs text-black/45 underline">Remove</button>
                  </div>
                )}
              </div>
              <span className="text-sm">{money(size.price * l.qty)}</span>
            </li>
          );
        })}
      </ul>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e: FormEvent) => { e.preventDefault(); setErr(s.applyPromo(code) ? '' : 'That code isn’t valid for this order.'); setCode(''); }}
      >
        <label className="sr-only" htmlFor="promo">Promo code</label>
        <input id="promo" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo or gift code" className="field flex-1 uppercase" />
        <button type="submit" className="rounded-xl bg-ink px-5 text-[11px] uppercase tracking-[0.18em] text-cream">Apply</button>
      </form>
      {err && <p className="mt-2 text-xs text-[#b3263e]">{err}</p>}
      {s.promo && (
        <p className="mt-2 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
          <span><CheckIcon size={12} className="mr-1 inline" />{s.promo.code} — {s.promo.label}</span>
          <button type="button" onClick={s.clearPromo} className="underline">Remove</button>
        </p>
      )}
      <dl className="mt-5 space-y-2 border-t border-black/5 pt-4 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(s.subtotal)}</dd></div>
        {s.discount > 0 && <div className="flex justify-between text-emerald-700"><dt>Discount</dt><dd>−{money(s.discount)}</dd></div>}
        <div className="flex justify-between"><dt>{s.fulfillment === 'pickup' ? 'Pickup' : 'Shipping'}</dt><dd>{s.shipping === 0 ? 'Free' : money(s.shipping)}</dd></div>
        <div className="flex justify-between border-t border-black/5 pt-3 font-serif text-2xl"><dt>Total</dt><dd>{money(s.total)}</dd></div>
      </dl>
      {s.fulfillment === 'ship' && s.subtotal < FREE_SHIPPING_MIN && <p className="mt-2 text-xs text-black/50">Add {money(FREE_SHIPPING_MIN - s.subtotal)} more for free shipping.</p>}
      <details className="mt-4 text-xs text-black/50">
        <summary className="cursor-pointer">Launch promo codes (demo — pending owner approval)</summary>
        <ul className="mt-2 space-y-1">{PROMOS.map((p) => <li key={p.code}><strong>{p.code}</strong> — {p.label}{p.min ? ` (min $${p.min})` : ''}</li>)}</ul>
      </details>
    </div>
  );
}

export function CheckoutView({ success }: { success: boolean }) {
  const s = useStore();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [demo, setDemo] = useState<{ orderNumber: string; total: number } | null>(null);

  useEffect(() => { if (success) s.clear(); }, [success]); // eslint-disable-line react-hooks/exhaustive-deps

  if (success || demo) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink text-champagne"><CheckIcon size={28} /></span>
        <h1 className="h-display mt-6 text-5xl">Thank you!</h1>
        {demo ? (
          <>
            <p className="mt-3 text-black/60">Order <strong>{demo.orderNumber}</strong> · {money(demo.total)}</p>
            <p className="mx-auto mt-4 max-w-md rounded-2xl border border-gold/30 bg-white p-4 text-sm text-black/60"><strong>Demonstration checkout.</strong> Live payments switch on once the owner adds their Square access token — customers then pay on Square&apos;s secure page with card, Apple Pay, Google Pay or Cash App Pay and get an emailed receipt.</p>
          </>
        ) : (
          <p className="mt-3 text-black/60">Your payment was received by Square and a receipt is on its way to your email. We&apos;ll be in touch about shipping or pickup.</p>
        )}
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-cream">Continue shopping</Link>
      </div>
    );
  }

  if (s.lines.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="h-display text-4xl">Your bag is empty</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-cream">Explore All Scents</Link>
      </div>
    );
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines: s.lines, email: fd.get('email'), name: fd.get('name'), note: fd.get('note'), fulfillment: s.fulfillment, promo: s.promo?.code ?? null }),
      });
      const data = (await r.json()) as { url?: string; demo?: boolean; orderNumber?: string; total?: number; error?: string };
      if (data.url) { window.location.href = data.url; return; }
      if (data.demo && data.orderNumber) { setDemo({ orderNumber: data.orderNumber, total: data.total ?? s.total }); s.clear(); window.scrollTo(0, 0); return; }
      setError(data.error ?? 'Something went wrong.');
    } catch {
      setError('Network error — please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form onSubmit={submit} className="space-y-6">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-8">
          <p className="font-serif text-2xl">Contact</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block"><span className="mb-1 block text-[11px] uppercase tracking-[0.18em] text-black/55">Full name *</span><input name="name" required autoComplete="name" className="field" /></label>
            <label className="block"><span className="mb-1 block text-[11px] uppercase tracking-[0.18em] text-black/55">Email *</span><input name="email" type="email" required autoComplete="email" className="field" /></label>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-8">
          <p className="font-serif text-2xl">How to get it</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {([['ship', 'Shipping', `Free over $${FREE_SHIPPING_MIN}, where available`, <TruckIcon key="t" />], ['pickup', 'Store pickup', BUSINESS.pickup, <PinIcon key="p" />]] as const).map(([id, label, sub, icon]) => (
              <button key={id} type="button" aria-pressed={s.fulfillment === id} onClick={() => s.setFulfillment(id)} className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${s.fulfillment === id ? 'border-ink bg-ink text-cream' : 'border-black/15'}`}>
                {icon}<span><span className="block font-medium">{label}</span><span className="text-xs opacity-70">{sub}</span></span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-black/50">{s.fulfillment === 'ship' ? 'You’ll enter your shipping address on Square’s secure payment page.' : 'We’ll message you when your order is ready for pickup.'}</p>
          <label className="mt-4 block"><span className="mb-1 block text-[11px] uppercase tracking-[0.18em] text-black/55">Order notes (e.g. almond-free request, gift message)</span><textarea name="note" rows={3} className="field" /></label>
        </div>
        <button type="submit" disabled={busy} className="btn-magnetic w-full rounded-full bg-ink py-5 text-[12px] uppercase tracking-[0.22em] text-cream disabled:opacity-60">
          {busy ? 'Preparing secure checkout…' : `Pay securely with Square · ${money(s.total)}`}
        </button>
        {error && <p className="text-center text-sm text-[#b3263e]" role="alert">{error}</p>}
        <p className="text-center text-xs text-black/50">Cards · Apple Pay · Google Pay · Cash App Pay — processed by Square. We never see your card details.</p>
      </form>
      <div className="lg:sticky lg:top-24 lg:self-start"><CartSummary /></div>
    </div>
  );
}
