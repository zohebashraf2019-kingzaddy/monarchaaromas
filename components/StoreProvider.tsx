'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FRAGRANCES, FREE_SHIPPING_MIN, SIZES, type Fragrance, type Size } from '@/lib/catalog';
import { PROMOS, SHIPPING_FLAT, findPromo, type Promo } from '@/lib/promos';

export interface CartLine {
  slug: string;
  sizeId: Size['id'];
  qty: number;
}

interface StoreCtx {
  lines: CartLine[];
  count: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  fulfillment: 'ship' | 'pickup';
  setFulfillment: (f: 'ship' | 'pickup') => void;
  promo: Promo | null;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  add: (slug: string, sizeId: Size['id'], qty?: number) => void;
  setQty: (slug: string, sizeId: Size['id'], qty: number) => void;
  remove: (slug: string, sizeId: Size['id']) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (slug: string) => void;
  drawerOpen: boolean;
  setDrawerOpen: (o: boolean) => void;
  toast: string | null;
  notify: (msg: string) => void;
}

const Ctx = createContext<StoreCtx | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const v = window.localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
}

export function lineInfo(l: CartLine): { f: Fragrance | undefined; size: Size } {
  return { f: FRAGRANCES.find((x) => x.slug === l.slug), size: SIZES.find((s) => s.id === l.sizeId) ?? SIZES[0] };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [promo, setPromo] = useState<Promo | null>(null);
  const [fulfillment, setFulfillment] = useState<'ship' | 'pickup'>('ship');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const subtotalRef = useRef(0);

  useEffect(() => {
    setLines(read<CartLine[]>('ma_cart', []));
    setWishlist(read<string[]>('ma_wish', []));
    const p = read<string | null>('ma_promo', null);
    if (p) setPromo(PROMOS.find((x) => x.code === p) ?? null);
    setReady(true);
  }, []);
  useEffect(() => { if (ready) write('ma_cart', lines); }, [lines, ready]);
  useEffect(() => { if (ready) write('ma_wish', wishlist); }, [wishlist, ready]);
  useEffect(() => { if (ready) write('ma_promo', promo?.code ?? null); }, [promo, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2600);
  }, []);

  const add = useCallback((slug: string, sizeId: Size['id'], qty = 1) => {
    setLines((ls) => {
      const i = ls.findIndex((l) => l.slug === slug && l.sizeId === sizeId);
      if (i >= 0) {
        const c = [...ls];
        c[i] = { ...c[i], qty: Math.min(20, c[i].qty + qty) };
        return c;
      }
      return [...ls, { slug, sizeId, qty }];
    });
  }, []);
  const setQty = useCallback((slug: string, sizeId: Size['id'], qty: number) => {
    setLines((ls) =>
      qty <= 0
        ? ls.filter((l) => !(l.slug === slug && l.sizeId === sizeId))
        : ls.map((l) => (l.slug === slug && l.sizeId === sizeId ? { ...l, qty: Math.min(20, qty) } : l)),
    );
  }, []);
  const remove = useCallback((slug: string, sizeId: Size['id']) => {
    setLines((ls) => ls.filter((l) => !(l.slug === slug && l.sizeId === sizeId)));
  }, []);
  const clear = useCallback(() => setLines([]), []);
  const toggleWish = useCallback((slug: string) => {
    setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));
  }, []);
  const applyPromo = useCallback((code: string) => {
    const p = findPromo(code, subtotalRef.current);
    if (p) setPromo(p);
    return !!p;
  }, []);
  const clearPromo = useCallback(() => setPromo(null), []);

  const value = useMemo<StoreCtx>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + lineInfo(l).size.price * l.qty, 0);
    subtotalRef.current = subtotal;
    const active = promo ? findPromo(promo.code, subtotal) : null;
    const discount = active?.type === 'percent' ? Math.round(subtotal * active.value) / 100 : 0;
    const after = subtotal - discount;
    const shipping =
      fulfillment === 'pickup' || count === 0 || subtotal >= FREE_SHIPPING_MIN || active?.type === 'shipping' ? 0 : SHIPPING_FLAT;
    return {
      lines, count, subtotal, discount, shipping, total: after + shipping,
      fulfillment, setFulfillment, promo: active, applyPromo, clearPromo,
      add, setQty, remove, clear, wishlist, toggleWish,
      drawerOpen, setDrawerOpen, toast, notify,
    };
  }, [lines, promo, fulfillment, applyPromo, clearPromo, add, setQty, remove, clear, wishlist, toggleWish, drawerOpen, toast, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): StoreCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore must be used inside StoreProvider');
  return c;
}
