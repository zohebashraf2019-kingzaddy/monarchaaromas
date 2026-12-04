import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { DISCLAIMER, FRAGRANCES } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Our Story', description: 'Monarcha Aromas is a Reno / Sparks small business crafting premium luxury-inspired fragrance oils for women, men and everyone.', alternates: { canonical: '/about' } };

export default function About() {
  return (
    <>
      <PageHero dark eyebrow="Our Story" title={<>Every Scent Tells a Story. <em className="text-champagne">Discover Yours.</em></>}>
        Discover a world of luxury-inspired fragrance oils designed to complement your individuality.
      </PageHero>
      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-10">
        <div className="relative aspect-square overflow-hidden rounded-3xl">
          <Image src="/images/gallery/roller-lineup.jpg" alt="Monarcha Aromas roller bottles" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="prose-luxe">
          <p className="eyebrow">Reno / Sparks, Nevada</p>
          <h2 className="!mt-3 !text-5xl">Smell expensive. Spend less.</h2>
          <p>Monarcha Aromas is a local small business making oil-based fragrances and sprays inspired by designer and luxury scents — with shipping available and local pickup in Sparks.</p>
          <p>From timeless classics to bold modern favorites, our collection of {FRAGRANCES.length} scents covers every mood, personality and occasion — for women, men and everyone in between.</p>
          <p>Each fragrance is blended with fragrance oils and almond oil for a smooth, skin-close wear. Have an almond allergy? Just ask — alternatives are available.</p>
          <p>Like the monarch butterfly in our logo, every scent is about transformation: a small ritual that changes how you feel when you walk into a room.</p>
          <div className="!mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-ink px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] text-cream">Shop the collection</Link>
            <Link href="/find-your-scent" className="rounded-full border border-black/20 px-7 py-3.5 text-[12px] uppercase tracking-[0.2em]">Find your scent</Link>
          </div>
        </div>
      </section>
      <p className="px-5 pb-16 text-center text-xs text-black/45">{DISCLAIMER}</p>
    </>
  );
}
