'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SIZES, getFragrance, type Size } from '@/lib/catalog';
import { useStore } from './StoreProvider';
import { HeartIcon, MinusIcon, PinIcon, PlusIcon, ShareIcon, TruckIcon } from './Icons';

export function PurchasePanel({ slug, dark, accent, squareHref, isNew }: { slug: string; dark: boolean; accent: string; squareHref: string; isNew: boolean }) {
  const f = getFragrance(slug)!;
  const router = useRouter();
  const { add, setDrawerOpen, notify, wishlist, toggleWish } = useStore();
  const [sizeId, setSizeId] = useState<Size['id']>('30ml');
  const [qty, setQty] = useState(1);
  const size = SIZES.find((s) => s.id === sizeId)!;
  const wished = wishlist.includes(slug);
  const line = dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.18)';
  const onAccent = dark ? '#120a02' : '#fff';

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `Monarcha Aromas — inspired by ${f.inspiredBy}`, url });
      else { await navigator.clipboard.writeText(url); notify('Link copied'); }
    } catch { /* cancelled */ }
  };

  return (
    <div className="mt-8 max-w-lg">
      <p className="font-serif text-4xl" style={{ color: accent }}>${size.price * qty}.00</p>
      <fieldset className="mt-5">
        <legend className="text-[11px] uppercase tracking-[0.2em] opacity-70">Choose a size</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {SIZES.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === sizeId} onClick={() => setSizeId(s.id)} className="rounded-2xl border px-3 py-3 text-left transition" style={s.id === sizeId ? { background: accent, color: onAccent, borderColor: accent } : { borderColor: line }}>
              <span className="block font-serif text-xl">{s.label}</span>
              <span className="block text-[11px] uppercase tracking-[0.15em] opacity-75">{s.format} · ${s.price}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border" style={{ borderColor: line }}>
          <button type="button" aria-label="Decrease quantity" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><MinusIcon size={14} /></button>
          <label className="sr-only" htmlFor="qty">Quantity</label>
          <input id="qty" inputMode="numeric" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(20, Number(e.target.value.replace(/\D/g, '')) || 1)))} className="w-8 bg-transparent text-center text-sm outline-none" />
          <button type="button" aria-label="Increase quantity" className="p-3" onClick={() => setQty((q) => Math.min(20, q + 1))}><PlusIcon size={14} /></button>
        </div>
        <button type="button" onClick={() => { add(slug, sizeId, qty); setDrawerOpen(true); notify(`${f.inspiredBy} · ${size.label} added`); }} className="btn-magnetic flex-1 rounded-full py-4 text-[12px] uppercase tracking-[0.22em]" style={{ background: accent, color: onAccent }}>
          Add to Bag
        </button>
        <button type="button" onClick={() => { toggleWish(slug); notify(wished ? 'Removed from favorites' : 'Saved to favorites'); }} aria-pressed={wished} aria-label="Save to favorites" className="rounded-full border p-3.5" style={{ borderColor: line }}>
          <HeartIcon size={18} filled={wished} />
        </button>
        <button type="button" onClick={share} aria-label="Share" className="rounded-full border p-3.5" style={{ borderColor: line }}><ShareIcon size={18} /></button>
      </div>
      <button type="button" onClick={() => { add(slug, sizeId, qty); router.push('/checkout'); }} className="mt-3 w-full rounded-full border py-4 text-[12px] uppercase tracking-[0.22em] transition hover:bg-white/10" style={{ borderColor: line }}>
        Buy Now
      </button>
      <ul className="mt-6 space-y-2 text-sm opacity-80">
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" />{isNew ? 'New arrival — reserve now, we’ll confirm availability' : 'Available · listed on our Square store'}</li>
        <li className="flex items-center gap-2"><TruckIcon size={16} /> Free shipping on orders over $50</li>
        <li className="flex items-center gap-2"><PinIcon size={16} /> Store pickup · Vista, Sparks NV</li>
      </ul>
      {!isNew && (
        <a href={squareHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-xs underline underline-offset-4 opacity-70 hover:opacity-100">View this item on the Monarcha Aromas Square store ↗</a>
      )}
      <p className="mt-6 text-xs leading-relaxed opacity-60">Our fragrance oils are inspired by popular designer scents and are not affiliated with or endorsed by the original brands.</p>
    </div>
  );
}
