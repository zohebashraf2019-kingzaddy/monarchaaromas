import Image from 'next/image';
import type { Fragrance } from '@/lib/catalog';
import { ENV_BY_ID } from '@/lib/environments';

/** Branded placeholder for fragrances that don't have product artwork yet (e.g. new arrivals). */
export function BottleTile({ f }: { f: Fragrance }) {
  const e = ENV_BY_ID[f.env];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center" style={{ background: `radial-gradient(circle at 50% 40%, ${e.glow}, transparent 65%), linear-gradient(160deg, ${e.bg[0]}, ${e.bg[1]})`, color: e.text }}>
      <Image src="/brand/mark-white.png" alt="" width={84} height={70} className="opacity-90" />
      <p className="font-serif text-xs italic opacity-80">Inspired by</p>
      <p className="font-serif text-lg leading-tight">{f.inspiredBy}</p>
      <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: e.accent }}>New arrival</p>
    </div>
  );
}
