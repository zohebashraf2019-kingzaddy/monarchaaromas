'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DISCLAIMER, FRAGRANCES, MOOD_LABEL, SIZES, COLLECTION_LABEL, type Fragrance, type Mood, type Size } from '@/lib/catalog';
import { ProductCard } from './ProductCard';
import { BottleTile } from './BottleTile';
import { useStore } from './StoreProvider';
import { CloseIcon, SearchIcon } from './Icons';

type Tab = 'all' | 'women' | 'men' | 'unisex' | 'new' | 'favorites';
type Sort = 'popular' | 'az' | 'za';

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'All Scents' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'unisex', label: 'Unisex' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'favorites', label: 'Favorites' },
];

export function Catalog({ initialTab = 'all', initialQuery = '' }: { initialTab?: Tab; initialQuery?: string }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [q, setQ] = useState(initialQuery);
  const [mood, setMood] = useState<Mood | 'any'>('any');
  const [sort, setSort] = useState<Sort>('popular');
  const [preview, setPreview] = useState<Fragrance | null>(null);
  const { wishlist } = useStore();

  useEffect(() => setTab(initialTab), [initialTab]);

  const counts = useMemo(() => ({
    all: FRAGRANCES.length,
    women: FRAGRANCES.filter((f) => f.collection === 'women').length,
    men: FRAGRANCES.filter((f) => f.collection === 'men').length,
    unisex: FRAGRANCES.filter((f) => f.collection === 'unisex').length,
    new: FRAGRANCES.filter((f) => f.isNew).length,
    favorites: wishlist.length,
  }), [wishlist]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l = FRAGRANCES.filter((f) => {
      if (tab === 'new' && !f.isNew) return false;
      if (tab === 'favorites' && !wishlist.includes(f.slug)) return false;
      if ((tab === 'women' || tab === 'men' || tab === 'unisex') && f.collection !== tab) return false;
      if (mood !== 'any' && !f.moods.includes(mood)) return false;
      if (needle && !`${f.inspiredBy} ${f.squareName}`.toLowerCase().includes(needle)) return false;
      return true;
    });
    l = [...l].sort((a, b) =>
      sort === 'az' ? a.inspiredBy.localeCompare(b.inspiredBy)
        : sort === 'za' ? b.inspiredBy.localeCompare(a.inspiredBy)
          : (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1) || (a.popularity ?? 99) - (b.popularity ?? 99),
    );
    return l;
  }, [tab, q, mood, sort, wishlist]);

  return (
    <div>
      <div className="sticky top-[64px] z-20 -mx-5 border-b border-black/5 bg-cream/90 px-5 py-4 backdrop-blur lg:-mx-10 lg:px-10">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist" aria-label="Collections">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} type="button" onClick={() => setTab(t.id)} className={`shrink-0 rounded-full border px-4 py-2 text-[12px] uppercase tracking-[0.16em] transition ${tab === t.id ? 'border-ink bg-ink text-cream' : 'border-black/15 text-black/70 hover:border-black/40'}`}>
              {t.label} <span className="opacity-60">({counts[t.id]})</span>
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
          <label className="relative block">
            <span className="sr-only">Search fragrances</span>
            <SearchIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by fragrance name — e.g. Baccarat, Sauvage, Delina" className="w-full rounded-full border border-black/15 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="sr-only">Filter by mood</span>
            <select value={mood} onChange={(e) => setMood(e.target.value as Mood | 'any')} className="w-full rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm">
              <option value="any">All moods</option>
              {(Object.keys(MOOD_LABEL) as Mood[]).map((m) => <option key={m} value={m}>{MOOD_LABEL[m]}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="w-full rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm">
              <option value="popular">Most loved</option>
              <option value="az">A → Z</option>
              <option value="za">Z → A</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-black/55" aria-live="polite">{list.length} fragrance{list.length === 1 ? '' : 's'}</p>
      {list.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-2xl">No scents match yet.</p>
          <p className="mt-2 text-sm text-black/55">{tab === 'favorites' ? 'Tap the heart on any fragrance to save it here.' : 'Try a different name or mood.'}</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {list.map((f) => <ProductCard key={f.slug} f={f} onQuickView={setPreview} />)}
        </div>
      )}
      <p className="mt-10 text-center text-xs text-black/50">{DISCLAIMER}</p>
      {preview && <QuickView f={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}

function QuickView({ f, onClose }: { f: Fragrance; onClose: () => void }) {
  const [sizeId, setSizeId] = useState<Size['id']>('30ml');
  const { add, setDrawerOpen } = useStore();
  const size = SIZES.find((s) => s.id === sizeId)!;
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Quick preview: ${f.inspiredBy}`} onClick={onClose}>
      <div className="animate-rise relative grid w-full max-w-3xl overflow-hidden rounded-t-3xl bg-cream sm:grid-cols-2 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close preview" className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2"><CloseIcon size={18} /></button>
        <div className="relative aspect-square bg-bone">
          {f.image ? <Image src={f.image} alt={`Ingredient artwork — inspired by ${f.inspiredBy}`} fill sizes="400px" className="object-cover" /> : <BottleTile f={f} />}
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-luxe text-gold">{COLLECTION_LABEL[f.collection]}</p>
          <p className="mt-3 font-serif text-sm italic text-black/55">Inspired by</p>
          <h2 className="font-serif text-3xl leading-tight">{f.inspiredBy}</h2>
          {f.moods.length > 0 && <p className="mt-2 text-sm text-black/60">{f.moods.map((m) => MOOD_LABEL[m]).join(' · ')}</p>}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {SIZES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === sizeId} onClick={() => setSizeId(s.id)} className={`rounded-xl border px-2 py-2 text-xs ${s.id === sizeId ? 'border-ink bg-ink text-cream' : 'border-black/15'}`}>
                <span className="block font-medium">{s.label}</span>
                <span className="block opacity-70">{s.format} · ${s.price}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { add(f.slug, sizeId, 1); onClose(); setDrawerOpen(true); }} className="mt-5 rounded-full bg-ink py-3.5 text-[12px] uppercase tracking-[0.2em] text-cream hover:bg-gold">
            Add to Bag — ${size.price}
          </button>
          <Link href={`/fragrance/${f.slug}`} className="mt-3 text-center text-sm underline underline-offset-4">View full details</Link>
          <p className="mt-auto pt-5 text-[11px] leading-relaxed text-black/45">{DISCLAIMER}</p>
        </div>
      </div>
    </div>
  );
}
