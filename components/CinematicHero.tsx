'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ENVIRONMENTS } from '@/lib/environments';
import { COLLECTION_LABEL, FREE_SHIPPING_MIN, MOOD_LABEL, SIZES, getFragrance, money, type Size } from '@/lib/catalog';
import { Bottle } from './Bottle';
import { ParticleCanvas } from './ParticleCanvas';
import { useStore } from './StoreProvider';
import { ArrowLeft, ArrowRight, MinusIcon, PlusIcon, TruckIcon, PinIcon, DropIcon } from './Icons';

const OUT_MS = 480;

export function CinematicHero() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [sizeId, setSizeId] = useState<Size['id']>('50ml');
  const [qty, setQty] = useState(1);
  const mouse = useRef({ x: 0.5, y: 0.5 });
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const busy = useRef(false);
  const { add, setDrawerOpen, notify } = useStore();

  const env = ENVIRONMENTS[index];
  const f = getFragrance(env.featured)!;
  const size = SIZES.find((s) => s.id === sizeId)!;

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('ma-hero-theme', { detail: { dark: env.dark, accent: env.accent } }));
  }, [env]);

  const go = useCallback((next: number) => {
    if (busy.current) return;
    const n = (next + ENVIRONMENTS.length) % ENVIRONMENTS.length;
    if (n === index) return;
    busy.current = true;
    setLeaving(true);
    window.setTimeout(() => {
      setIndex(n);
      setQty(1);
      setLeaving(false);
      window.setTimeout(() => { busy.current = false; }, 600);
    }, OUT_MS);
  }, [index]);

  // keyboard navigation while hero is on screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = stage.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight * 0.5) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index]);

  // gentle parallax driven by the pointer
  const onMove = (e: PointerEvent) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    mouse.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    stage.current?.style.setProperty('--mx', String(mouse.current.x - 0.5));
    stage.current?.style.setProperty('--my', String(mouse.current.y - 0.5));
  };

  const addToBag = (buyNow: boolean) => {
    add(f.slug, sizeId, qty);
    if (buyNow) window.location.href = '/checkout';
    else { setDrawerOpen(true); notify(`${f.inspiredBy} · ${size.label} added to your bag`); }
  };

  const textCls = `transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${leaving ? 'opacity-0 translate-y-4 blur-sm' : 'opacity-100 translate-y-0 blur-0'}`;

  return (
    <section
      ref={stage}
      onPointerMove={onMove}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      className="hero relative isolate min-h-[100svh] overflow-hidden"
      style={{ color: env.text }}
      aria-roledescription="carousel"
      aria-label="Featured fragrance worlds"
    >
      {/* background layers crossfade for smooth color interpolation */}
      {ENVIRONMENTS.map((e, i) => (
        <div
          key={e.id}
          aria-hidden="true"
          className="absolute inset-0 -z-20 transition-opacity duration-[1100ms] ease-in-out"
          style={{
            opacity: i === index ? 1 : 0,
            background: `radial-gradient(ellipse 60% 55% at 50% 48%, ${e.glow}, transparent 70%), radial-gradient(ellipse at 80% 10%, ${e.bg[2]}55, transparent 55%), linear-gradient(160deg, ${e.bg[0]} 0%, ${e.bg[1]} 55%, ${e.bg[2]} 120%)`,
          }}
        />
      ))}
      <div aria-hidden="true" className="grain absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay" />
      <ParticleCanvas env={env} mouse={mouse} />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] grid-cols-1 items-center gap-6 px-5 pb-40 pt-28 lg:grid-cols-[1fr_1.1fr_0.9fr] lg:gap-4 lg:px-10 lg:pb-32">
        {/* LEFT — editorial */}
        <div className={`order-2 lg:order-1 ${textCls}`}>
          <p className="text-[11px] uppercase tracking-luxe" style={{ color: env.accent }}>
            {env.name} · {COLLECTION_LABEL[f.collection]}
          </p>
          <p className="mt-5 font-serif text-sm italic" style={{ color: env.muted }}>Inspired by</p>
          <h1 className="font-serif text-[clamp(2.6rem,6vw,5.6rem)] font-light leading-[0.95] tracking-tight">{f.inspiredBy}</h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed" style={{ color: env.muted }}>
            {env.campaign} A Monarcha Aromas fragrance oil, hand-blended with premium fragrance oils and almond oil — almond-free available on request.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {f.moods.map((m) => (
              <span key={m} className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.18em]" style={{ borderColor: `${env.accent}66`, color: env.accent }}>
                {MOOD_LABEL[m]}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/fragrance/${f.slug}`} className="btn-magnetic rounded-full px-7 py-3.5 text-[12px] uppercase tracking-[0.22em]" style={{ background: env.accent, color: env.dark ? '#120a02' : '#fff' }}>
              Discover Fragrance
            </Link>
            <Link href={`/shop?c=${f.collection}`} className="rounded-full border px-7 py-3.5 text-[12px] uppercase tracking-[0.22em] transition hover:bg-white/10" style={{ borderColor: `${env.text}55` }}>
              Explore Collection
            </Link>
          </div>
        </div>

        {/* CENTER — ingredient art + floating bottle */}
        <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-[460px] lg:order-2">
          <div
            className="absolute left-1/2 top-[44%] aspect-square w-[88%]"
            style={{ transform: `translate(calc(-50% + var(--mx,0) * -26px), calc(-50% + var(--my,0) * -18px))` }}
          >
           <div className={`absolute inset-0 transition-all duration-700 ${leaving ? 'scale-90 opacity-0' : 'scale-100 opacity-100'}`}>
            <div className="absolute inset-0 rounded-full blur-3xl" style={{ background: env.glow }} />
            {f.image && (
              <Image
                key={f.slug}
                src={f.image}
                alt={`Ingredient artwork for the fragrance inspired by ${f.inspiredBy}`}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 420px"
                className="ingredient-mask rounded-full object-cover opacity-80"
              />
            )}
           </div>
          </div>
          <div
            className={`absolute inset-x-[18%] bottom-[2%] top-[6%] transition-all duration-[650ms] ease-[cubic-bezier(.2,.8,.2,1)] ${leaving ? 'translate-y-[30%] -rotate-6 opacity-0' : 'translate-y-0 rotate-0 opacity-100'}`}
          >
            <div className="float-slow h-full w-full">
              <div className="h-full w-full transition-transform duration-300 ease-out" style={{ transform: `perspective(900px) rotateY(calc(var(--mx,0) * 14deg)) rotateX(calc(var(--my,0) * -8deg))` }}>
                <Bottle liquid={env.liquid} name={f.inspiredBy} id={env.id} />
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-1/2 h-6 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/40 blur-xl" aria-hidden="true" />
        </div>

        {/* RIGHT — glass purchase panel */}
        <div className={`order-3 ${textCls}`}>
          <div className="glass mx-auto max-w-sm rounded-3xl p-6" style={{ borderColor: `${env.text}26`, background: env.dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.45)' }}>
            <div className="flex items-baseline justify-between">
              <p className="font-serif text-xl">{f.inspiredBy}</p>
              <p className="font-serif text-2xl" style={{ color: env.accent }}>{money(size.price * qty)}</p>
            </div>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em]" style={{ color: env.muted }}>Monarcha Aromas · {size.format}</p>
            <fieldset className="mt-5">
              <legend className="text-[11px] uppercase tracking-[0.2em]" style={{ color: env.muted }}>Size</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeId(s.id)}
                    aria-pressed={s.id === sizeId}
                    className="rounded-xl border px-2 py-2.5 text-center text-xs transition"
                    style={s.id === sizeId ? { background: env.accent, color: env.dark ? '#120a02' : '#fff', borderColor: env.accent } : { borderColor: `${env.text}33` }}
                  >
                    <span className="block font-medium">{s.label}</span>
                    <span className="block opacity-75">{s.format} · ${s.price}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center rounded-full border" style={{ borderColor: `${env.text}33` }}>
                <button type="button" aria-label="Decrease quantity" className="p-2.5" onClick={() => setQty((q) => Math.max(1, q - 1))}><MinusIcon size={14} /></button>
                <span className="w-6 text-center text-sm" aria-live="polite">{qty}</span>
                <button type="button" aria-label="Increase quantity" className="p-2.5" onClick={() => setQty((q) => Math.min(20, q + 1))}><PlusIcon size={14} /></button>
              </div>
              <button type="button" onClick={() => addToBag(false)} className="btn-magnetic flex-1 rounded-full py-3 text-[12px] uppercase tracking-[0.2em]" style={{ background: env.accent, color: env.dark ? '#120a02' : '#fff' }}>
                Add to Bag
              </button>
            </div>
            <button type="button" onClick={() => addToBag(true)} className="mt-2 w-full rounded-full border py-3 text-[12px] uppercase tracking-[0.2em] transition hover:bg-white/10" style={{ borderColor: `${env.text}44` }}>
              Buy Now
            </button>
            <ul className="mt-5 space-y-2 text-[12.5px]" style={{ color: env.muted }}>
              <li className="flex items-center gap-2"><TruckIcon size={16} /> Free shipping on orders over ${FREE_SHIPPING_MIN}</li>
              <li className="flex items-center gap-2"><PinIcon size={16} /> Local pickup in Sparks, NV</li>
              <li className="flex items-center gap-2"><DropIcon size={16} /> Oil-based · almond-free on request</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-6">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 lg:px-10">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous fragrance" className="hidden rounded-full border p-3 transition hover:bg-white/10 sm:block" style={{ borderColor: `${env.text}44` }}><ArrowLeft size={18} /></button>
          <div className="no-scrollbar flex flex-1 items-end justify-center gap-3 overflow-x-auto sm:gap-5" role="tablist" aria-label="Choose a fragrance world">
            {ENVIRONMENTS.map((e, i) => {
              const ff = getFragrance(e.featured)!;
              const active = i === index;
              return (
                <button
                  key={e.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${e.name}: inspired by ${ff.inspiredBy}`}
                  onClick={() => go(i)}
                  className={`group flex shrink-0 flex-col items-center gap-2 transition-all duration-500 ${active ? 'opacity-100' : 'opacity-55 hover:opacity-90'}`}
                >
                  <span className={`relative block overflow-hidden rounded-full border-2 transition-all duration-500 ${active ? 'h-16 w-16' : 'h-12 w-12'}`} style={{ borderColor: active ? env.accent : 'transparent' }}>
                    {ff.image && <Image src={ff.image} alt="" fill sizes="64px" className="object-cover" />}
                  </span>
                  <span className="hidden text-[10px] uppercase tracking-[0.2em] md:block">{e.name}</span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next fragrance" className="hidden rounded-full border p-3 transition hover:bg-white/10 sm:block" style={{ borderColor: `${env.text}44` }}><ArrowRight size={18} /></button>
        </div>
        <p className="mt-3 text-center text-[10px] uppercase tracking-[0.3em]" style={{ color: env.muted }} aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(ENVIRONMENTS.length).padStart(2, '0')} — {f.inspiredBy}
          <span className="hidden sm:inline"> · use ← → keys</span>
        </p>
      </div>
    </section>
  );
}
