'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FREE_SHIPPING_MIN, money } from '@/lib/catalog';
import { lineInfo, useStore } from './StoreProvider';
import { BottleTile } from './BottleTile';
import { CloseIcon, MinusIcon, PlusIcon } from './Icons';
import { NewsletterForm } from './NewsletterForm';

export function CartDrawer() {
  const s = useStore();
  const { drawerOpen, setDrawerOpen } = s;
  const pathname = usePathname();
  useEffect(() => { setDrawerOpen(false); }, [pathname, setDrawerOpen]);
  useEffect(() => {
    if (!drawerOpen) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [drawerOpen, setDrawerOpen]);

  const toFree = Math.max(0, FREE_SHIPPING_MIN - s.subtotal);
  return (
    <div className={`fixed inset-0 z-[80] ${drawerOpen ? '' : 'pointer-events-none'}`} aria-hidden={!drawerOpen}>
      <div className={`absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-500 ${drawerOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`} role="dialog" aria-modal="true" aria-label="Shopping bag">
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
          <p className="font-serif text-2xl">Your Bag <span className="text-base text-black/45">({s.count})</span></p>
          <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close bag" className="rounded-full p-2 hover:bg-black/5"><CloseIcon /></button>
        </div>
        <div className="px-6 pt-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-black/10"><div className="h-full rounded-full bg-gold transition-all duration-700" style={{ width: `${Math.min(100, (s.subtotal / FREE_SHIPPING_MIN) * 100)}%` }} /></div>
          <p className="mt-2 text-xs text-black/60">{toFree > 0 ? <>You&apos;re <strong>{money(toFree)}</strong> away from free shipping.</> : 'You’ve unlocked free shipping ✨'}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {s.lines.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl">Your bag is empty</p>
              <p className="mt-2 text-sm text-black/55">Find a scent that feels uniquely yours.</p>
              <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 text-[12px] uppercase tracking-[0.2em] text-cream">Explore All Scents</Link>
            </div>
          ) : (
            <ul className="divide-y divide-black/5">
              {s.lines.map((l) => {
                const { f, size } = lineInfo(l);
                if (!f) return null;
                return (
                  <li key={`${l.slug}-${l.sizeId}`} className="flex gap-4 py-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-bone">
                      {f.image ? <Image src={f.image} alt="" fill sizes="80px" className="object-cover" /> : <BottleTile f={f} />}
                    </div>
                    <div className="flex flex-1 flex-col">
                      <p className="font-serif text-xs italic text-black/50">Inspired by</p>
                      <p className="font-serif leading-tight">{f.inspiredBy}</p>
                      <p className="text-xs text-black/55">{size.label} {size.format}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-black/15">
                          <button type="button" aria-label="Decrease" className="p-1.5" onClick={() => s.setQty(l.slug, l.sizeId, l.qty - 1)}><MinusIcon size={12} /></button>
                          <span className="w-6 text-center text-sm">{l.qty}</span>
                          <button type="button" aria-label="Increase" className="p-1.5" onClick={() => s.setQty(l.slug, l.sizeId, l.qty + 1)}><PlusIcon size={12} /></button>
                        </div>
                        <span className="text-sm">{money(size.price * l.qty)}</span>
                      </div>
                    </div>
                    <button type="button" onClick={() => s.remove(l.slug, l.sizeId)} aria-label={`Remove ${f.inspiredBy}`} className="self-start p-1 text-black/40 hover:text-ink"><CloseIcon size={16} /></button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {s.lines.length > 0 && (
          <div className="border-t border-black/5 px-6 py-5">
            <div className="flex justify-between text-sm"><span>Subtotal</span><span>{money(s.subtotal)}</span></div>
            {s.discount > 0 && <div className="flex justify-between text-sm text-emerald-700"><span>{s.promo?.code}</span><span>−{money(s.discount)}</span></div>}
            <p className="mt-1 text-xs text-black/50">Shipping, pickup & promo codes at checkout.</p>
            <Link href="/checkout" className="mt-4 block rounded-full bg-ink py-4 text-center text-[12px] uppercase tracking-[0.22em] text-cream transition hover:bg-gold">Secure Checkout · {money(s.subtotal - s.discount)}</Link>
            <Link href="/cart" className="mt-2 block text-center text-sm underline underline-offset-4">View full bag</Link>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div className={`pointer-events-none fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 transition-all duration-500 ${toast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} role="status" aria-live="polite">
      {toast && <div className="rounded-full bg-ink px-5 py-3 text-sm text-cream shadow-xl">{toast}</div>}
    </div>
  );
}

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = !!window.localStorage.getItem('ma_popup_seen') || !!window.localStorage.getItem('ma_subscribed'); } catch { /* ignore */ }
    if (seen) return;
    const t = window.setTimeout(() => setOpen(true), 14000);
    return () => window.clearTimeout(t);
  }, []);
  const close = () => {
    setOpen(false);
    try { window.localStorage.setItem('ma_popup_seen', '1'); } catch { /* ignore */ }
  };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Get 10% off your first order" onClick={close}>
      <div className="animate-rise relative grid w-full max-w-3xl overflow-hidden rounded-t-3xl bg-cream sm:grid-cols-2 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2"><CloseIcon size={18} /></button>
        <div className="relative hidden min-h-[360px] sm:block">
          <Image src="/images/gallery/roller-lineup.jpg" alt="A row of Monarcha Aromas roller bottles" fill sizes="400px" className="object-cover" />
        </div>
        <div className="p-8 sm:p-10">
          <p className="text-[11px] uppercase tracking-luxe text-gold">Members only</p>
          <p className="mt-3 font-serif text-4xl leading-tight">10% off your first scent</p>
          <p className="mt-3 text-sm text-black/60">Join the Monarcha list for new arrivals, restocks and exclusive offers.</p>
          <div className="mt-6"><NewsletterForm /></div>
          <button type="button" onClick={close} className="mt-4 text-xs text-black/45 underline">No thanks</button>
        </div>
      </div>
    </div>
  );
}

/** Adds the `in` class when elements with [data-reveal] scroll into view. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
