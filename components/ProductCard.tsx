'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { COLLECTION_LABEL, SIZES, type Fragrance, type Size } from '@/lib/catalog';
import { useStore } from './StoreProvider';
import { EyeIcon, HeartIcon, ShareIcon } from './Icons';
import { BottleTile } from './BottleTile';

export function ProductCard({ f, onQuickView }: { f: Fragrance; onQuickView?: (f: Fragrance) => void }) {
  const { add, wishlist, toggleWish, notify, setDrawerOpen } = useStore();
  const [sizeId, setSizeId] = useState<Size['id']>('10ml');
  const size = SIZES.find((s) => s.id === sizeId)!;
  const wished = wishlist.includes(f.slug);

  const share = async () => {
    const url = `${window.location.origin}/fragrance/${f.slug}`;
    const data = { title: `Monarcha Aromas — inspired by ${f.inspiredBy}`, url };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(url); notify('Link copied'); }
    } catch { /* cancelled */ }
  };

  return (
    <article className="group card-lift relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
      <div className="relative aspect-square overflow-hidden bg-bone">
        <Link href={`/fragrance/${f.slug}`} aria-label={`View ${f.inspiredBy}`}>
          {f.image ? (
            <Image src={f.image} alt={`Monarcha Aromas fragrance inspired by ${f.inspiredBy} — ingredient artwork`} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
          ) : (
            <BottleTile f={f} />
          )}
        </Link>
        <div className="absolute left-3 top-3 flex gap-1.5">
          {f.isNew && <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-champagne">New</span>}
          <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-ink backdrop-blur">{COLLECTION_LABEL[f.collection]}</span>
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button type="button" onClick={() => { toggleWish(f.slug); notify(wished ? 'Removed from favorites' : 'Saved to favorites'); }} aria-pressed={wished} aria-label={wished ? 'Remove from favorites' : 'Add to favorites'} className="rounded-full bg-white/90 p-2 text-ink shadow-sm backdrop-blur transition hover:scale-110">
            <HeartIcon size={16} filled={wished} className={wished ? 'text-[#b3263e]' : ''} />
          </button>
          <button type="button" onClick={share} aria-label="Share fragrance" className="rounded-full bg-white/90 p-2 text-ink opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100 focus:opacity-100">
            <ShareIcon size={16} />
          </button>
          {onQuickView && (
            <button type="button" onClick={() => onQuickView(f)} aria-label="Quick preview" className="rounded-full bg-white/90 p-2 text-ink opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100 focus:opacity-100">
              <EyeIcon size={16} />
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-serif text-[12px] italic text-black/55">Inspired by</p>
        <h3 className="font-serif text-lg leading-tight text-ink">
          <Link href={`/fragrance/${f.slug}`} className="hover:text-gold">{f.inspiredBy}</Link>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          {f.isNew ? 'New arrival — message to order' : 'Available on our Square store'}
        </p>
        <div className="mt-3 flex gap-1.5" role="group" aria-label="Bottle size">
          {SIZES.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === sizeId} onClick={() => setSizeId(s.id)} className={`flex-1 rounded-lg border px-1 py-1.5 text-[11px] transition ${s.id === sizeId ? 'border-ink bg-ink text-cream' : 'border-black/15 text-black/70 hover:border-black/40'}`}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-serif text-xl text-ink">${size.price}</span>
          <button
            type="button"
            onClick={() => { add(f.slug, sizeId, 1); notify(`${f.inspiredBy} · ${size.label} added`); setDrawerOpen(true); }}
            className="rounded-full bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-cream transition hover:bg-gold"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}
