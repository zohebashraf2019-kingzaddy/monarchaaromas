'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { FRAGRANCES, SIZES, type Size } from '@/lib/catalog';
import { useStore } from './StoreProvider';
import { BottleTile } from './BottleTile';
import { CheckIcon, GiftIcon } from './Icons';

const BOX_SIZES = [3, 5] as const;

export function GiftBuilder() {
  const [boxSize, setBoxSize] = useState<(typeof BOX_SIZES)[number]>(3);
  const [sizeId, setSizeId] = useState<Size['id']>('10ml');
  const [picked, setPicked] = useState<string[]>([]);
  const [q, setQ] = useState('');
  const { add, setDrawerOpen, notify } = useStore();
  const size = SIZES.find((s) => s.id === sizeId)!;
  const list = useMemo(() => FRAGRANCES.filter((f) => f.inspiredBy.toLowerCase().includes(q.toLowerCase())), [q]);

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : p.length >= boxSize ? p : [...p, slug]));

  const addBundle = () => {
    picked.forEach((s) => add(s, sizeId, 1));
    notify(`Gift bundle of ${picked.length} added — add a gift message at checkout`);
    setDrawerOpen(true);
    setPicked([]);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full bg-white p-1 ring-1 ring-black/10">
            {BOX_SIZES.map((b) => (
              <button key={b} type="button" aria-pressed={boxSize === b} onClick={() => { setBoxSize(b); setPicked((p) => p.slice(0, b)); }} className={`rounded-full px-5 py-2 text-sm ${boxSize === b ? 'bg-ink text-cream' : ''}`}>{b} scents</button>
            ))}
          </div>
          <div className="flex rounded-full bg-white p-1 ring-1 ring-black/10">
            {SIZES.map((s) => (
              <button key={s.id} type="button" aria-pressed={sizeId === s.id} onClick={() => setSizeId(s.id)} className={`rounded-full px-4 py-2 text-sm ${sizeId === s.id ? 'bg-ink text-cream' : ''}`}>{s.label}</button>
            ))}
          </div>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search scents…" aria-label="Search scents" className="field max-w-xs !rounded-full" />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 xl:grid-cols-6">
          {list.map((f) => {
            const on = picked.includes(f.slug);
            return (
              <button key={f.slug} type="button" aria-pressed={on} onClick={() => toggle(f.slug)} className={`group relative overflow-hidden rounded-2xl text-left ring-2 transition ${on ? 'ring-gold' : 'ring-transparent hover:ring-black/20'}`}>
                <div className="relative aspect-square bg-bone">
                  {f.image ? <Image src={f.image} alt="" fill sizes="160px" className="object-cover" /> : <BottleTile f={f} />}
                  {on && <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-gold text-white"><CheckIcon size={16} /></span>}
                </div>
                <p className="bg-white px-2 py-2 text-[11px] leading-tight">{f.inspiredBy}</p>
              </button>
            );
          })}
        </div>
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl bg-ink p-7 text-cream">
          <GiftIcon size={28} className="text-champagne" />
          <p className="mt-3 font-serif text-3xl">Your gift bundle</p>
          <p className="mt-1 text-sm text-cream/60">{picked.length} of {boxSize} chosen · {size.label} {size.format}</p>
          <div className="mt-5 grid grid-cols-5 gap-2">
            {Array.from({ length: boxSize }).map((_, i) => {
              const f = FRAGRANCES.find((x) => x.slug === picked[i]);
              return (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl border border-dashed border-cream/25">
                  {f?.image && <Image src={f.image} alt={f.inspiredBy} fill sizes="60px" className="object-cover" />}
                </div>
              );
            })}
          </div>
          <p className="mt-5 font-serif text-4xl text-champagne">${size.price * picked.length}</p>
          <button type="button" disabled={picked.length < boxSize} onClick={addBundle} className="mt-5 w-full rounded-full bg-champagne py-4 text-[12px] uppercase tracking-[0.2em] text-ink disabled:opacity-40">
            {picked.length < boxSize ? `Choose ${boxSize - picked.length} more` : 'Add bundle to bag'}
          </button>
          <p className="mt-3 text-xs text-cream/50">Packed in a Monarcha organza gift bag. Add your gift message in the order notes.</p>
        </div>
      </aside>
    </div>
  );
}
