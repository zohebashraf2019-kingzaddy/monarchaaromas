'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { FRAGRANCES, MOOD_LABEL, SIZES, type Collection, type Fragrance, type Mood, type Size } from '@/lib/catalog';
import { ENV_BY_ID } from '@/lib/environments';
import { useStore } from './StoreProvider';
import { ArrowLeft, CheckIcon } from './Icons';

type W = Partial<Record<Mood, number>>;
interface Opt { id: string; label: string; hint?: string; w?: W; collection?: Collection | 'any'; size?: Size['id'] }
interface Q { id: string; title: string; sub: string; multi?: boolean; options: Opt[] }

const QUESTIONS: Q[] = [
  {
    id: 'family', title: 'Which scent families draw you in?', sub: 'Pick as many as you like.', multi: true,
    options: (Object.keys(MOOD_LABEL) as Mood[]).map((m) => ({ id: m, label: MOOD_LABEL[m], w: { [m]: 3 } })),
  },
  {
    id: 'atmosphere', title: 'What atmosphere should it create?', sub: 'Imagine the room the moment you walk in.',
    options: [
      { id: 'romantic', label: 'Romantic & soft', hint: 'Candlelight, silk, roses', w: { floral: 2, sweet: 1 } },
      { id: 'fresh', label: 'Fresh & effortless', hint: 'Open windows, sea air', w: { fresh: 3 } },
      { id: 'cozy', label: 'Cozy & inviting', hint: 'Vanilla, warmth, cashmere', w: { sweet: 2, warm: 1 } },
      { id: 'mysterious', label: 'Mysterious & magnetic', hint: 'Smoke, amber, after dark', w: { bold: 2, warm: 1, woody: 1 } },
      { id: 'grounded', label: 'Grounded & natural', hint: 'Cedar, sage, forest', w: { woody: 3, fresh: 1 } },
    ],
  },
  {
    id: 'season', title: 'Your favorite season to wear scent?', sub: 'We’ll lean into its mood.',
    options: [
      { id: 'spring', label: 'Spring', w: { floral: 2, fresh: 1 } },
      { id: 'summer', label: 'Summer', w: { fresh: 2, floral: 1 } },
      { id: 'fall', label: 'Fall', w: { warm: 2, woody: 1 } },
      { id: 'winter', label: 'Winter', w: { sweet: 1, warm: 1, bold: 2 } },
    ],
  },
  {
    id: 'use', title: 'When will you wear it most?', sub: 'Everyday staple or showstopper?',
    options: [
      { id: 'everyday', label: 'Everyday wear', w: { fresh: 2, floral: 1 } },
      { id: 'work', label: 'Work & errands', w: { fresh: 1, woody: 2 } },
      { id: 'date', label: 'Date night', w: { sweet: 2, bold: 1, floral: 1 } },
      { id: 'occasion', label: 'Special occasions', w: { bold: 2, warm: 2 } },
    ],
  },
  {
    id: 'who', title: 'Which collection should we search?', sub: 'Great scent has no rules.',
    options: [
      { id: 'women', label: 'Women’s', collection: 'women' },
      { id: 'men', label: 'Men’s', collection: 'men' },
      { id: 'unisex', label: 'Unisex', collection: 'unisex' },
      { id: 'any', label: 'Surprise me — all of them', collection: 'any' },
    ],
  },
  {
    id: 'budget', title: 'What’s your budget?', sub: 'Every scent comes in all three sizes.',
    options: SIZES.map((s) => ({ id: s.id, label: `$${s.price} — ${s.label} ${s.format}`, hint: s.id === '10ml' ? 'Perfect to try or travel' : s.id === '30ml' ? 'Our everyday favorite' : 'The full signature spray', size: s.id })),
  },
];

export function FragranceFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const { add, setDrawerOpen, notify } = useStore();
  const done = step >= QUESTIONS.length;
  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];

  const pick = (opt: Opt) => {
    const cur = answers[q.id] ?? [];
    if (q.multi) {
      setAnswers({ ...answers, [q.id]: cur.includes(opt.id) ? cur.filter((x) => x !== opt.id) : [...cur, opt.id] });
    } else {
      setAnswers({ ...answers, [q.id]: [opt.id] });
      window.setTimeout(() => setStep((s) => s + 1), 280);
    }
  };

  const results = useMemo(() => {
    if (!done) return [] as { f: Fragrance; pct: number }[];
    const weights: W = {};
    let coll = 'any' as Collection | 'any';
    QUESTIONS.forEach((qq) => (answers[qq.id] ?? []).forEach((id) => {
      const o = qq.options.find((x) => x.id === id);
      if (!o) return;
      if (o.collection) coll = o.collection;
      Object.entries(o.w ?? {}).forEach(([m, v]) => { weights[m as Mood] = (weights[m as Mood] ?? 0) + (v ?? 0); });
    }));
    const max = Object.values(weights).reduce((a, b) => a + (b ?? 0), 0) || 1;
    return FRAGRANCES.filter((f) => f.moods.length > 0 && (coll === 'any' || f.collection === coll))
      .map((f) => {
        const s = f.moods.reduce((n, m) => n + (weights[m] ?? 0), 0) / Math.sqrt(f.moods.length);
        return { f, s };
      })
      .sort((a, b) => b.s - a.s || (a.f.popularity ?? 99) - (b.f.popularity ?? 99))
      .slice(0, 3)
      .map(({ f, s }, i) => ({ f, pct: Math.max(72, Math.min(98, Math.round(60 + (s / max) * 60) - i * 3)) }));
  }, [done, answers]);

  const sizeId = (answers.budget?.[0] as Size['id']) ?? '30ml';
  const size = SIZES.find((s) => s.id === sizeId)!;

  if (done) {
    return (
      <div className="animate-rise">
        <p className="eyebrow text-center">Your matches</p>
        <h2 className="h-display mt-3 text-center text-5xl">Your signature scents</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {results.map(({ f, pct }, i) => {
            const e = ENV_BY_ID[f.env];
            return (
              <article key={f.slug} className="animate-rise overflow-hidden rounded-3xl shadow-xl" style={{ animationDelay: `${i * 140}ms`, background: `linear-gradient(160deg, ${e.bg[0]}, ${e.bg[1]})`, color: e.text }}>
                <div className="relative aspect-square">
                  {f.image && <Image src={f.image} alt={`Ingredient artwork — inspired by ${f.inspiredBy}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />}
                  <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">{pct}% match</span>
                  {i === 0 && <span className="absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em]" style={{ background: e.accent, color: e.dark ? '#120a02' : '#fff' }}>Top pick</span>}
                </div>
                <div className="p-6">
                  <p className="font-serif text-sm italic opacity-70">Inspired by</p>
                  <p className="font-serif text-2xl leading-tight">{f.inspiredBy}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em]" style={{ color: e.accent }}>{f.moods.map((m) => MOOD_LABEL[m]).join(' · ')}</p>
                  <div className="mt-5 flex gap-2">
                    <button type="button" onClick={() => { add(f.slug, sizeId, 1); notify(`${f.inspiredBy} added`); setDrawerOpen(true); }} className="flex-1 rounded-full py-3 text-[11px] uppercase tracking-[0.2em]" style={{ background: e.accent, color: e.dark ? '#120a02' : '#fff' }}>
                      Add {size.label} · ${size.price}
                    </button>
                    <Link href={`/fragrance/${f.slug}`} className="rounded-full border px-4 py-3 text-[11px] uppercase tracking-[0.2em]" style={{ borderColor: `${e.text}55` }}>View</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <button type="button" onClick={() => { setAnswers({}); setStep(0); }} className="text-sm underline underline-offset-4">Retake the finder</button>
          <p className="mx-auto mt-6 max-w-xl text-xs text-black/45">Matches use the scent moods shown in our catalog. Not sure? Message Monarcha Aromas for a personal recommendation — or start with 10 ml rollers to sample a few.</p>
        </div>
      </div>
    );
  }

  const selected = answers[q.id] ?? [];
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-3" aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}>
        {QUESTIONS.map((x, i) => <span key={x.id} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-gold' : 'bg-black/10'}`} />)}
      </div>
      <div key={q.id} className="animate-rise mt-10">
        <p className="eyebrow">Question {step + 1} of {QUESTIONS.length}</p>
        <h2 className="h-display mt-3 text-4xl md:text-5xl">{q.title}</h2>
        <p className="mt-2 text-black/55">{q.sub}</p>
        <div className={`mt-8 grid gap-3 ${q.options.length > 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
          {q.options.map((o) => {
            const on = selected.includes(o.id);
            return (
              <button key={o.id} type="button" aria-pressed={on} onClick={() => pick(o)} className={`flex items-center justify-between rounded-2xl border px-6 py-5 text-left transition ${on ? 'border-ink bg-ink text-cream' : 'border-black/10 bg-white hover:border-black/40'}`}>
                <span>
                  <span className="block font-serif text-xl">{o.label}</span>
                  {o.hint && <span className={`block text-sm ${on ? 'text-cream/70' : 'text-black/50'}`}>{o.hint}</span>}
                </span>
                {on && <CheckIcon className="text-champagne" />}
              </button>
            );
          })}
        </div>
        <div className="mt-8 flex items-center justify-between">
          <button type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="flex items-center gap-1 text-sm disabled:opacity-30"><ArrowLeft size={16} /> Back</button>
          {q.multi && (
            <button type="button" disabled={selected.length === 0} onClick={() => setStep((s) => s + 1)} className="rounded-full bg-ink px-8 py-3.5 text-[12px] uppercase tracking-[0.2em] text-cream disabled:opacity-30">Continue</button>
          )}
        </div>
      </div>
    </div>
  );
}
