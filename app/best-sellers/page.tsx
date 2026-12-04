import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductCard } from '@/components/ProductCard';
import { mostLoved } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Most Loved Fragrances', description: 'The Monarcha Aromas fragrances customers reach for most, ranked by popularity on our Square store.', alternates: { canonical: '/best-sellers' } };

export default function BestSellers() {
  const list = mostLoved(16);
  return (
    <>
      <PageHero eyebrow="Most Loved" title="Customer favorites">Ranked by popularity on the Monarcha Aromas Square store.</PageHero>
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-3 px-5 py-14 sm:gap-5 md:grid-cols-3 lg:px-10 xl:grid-cols-4">
        {list.map((f, i) => (
          <div key={f.slug} className="relative">
            <span className="absolute -left-1 -top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-ink font-serif text-sm text-champagne">{i + 1}</span>
            <ProductCard f={f} />
          </div>
        ))}
      </div>
    </>
  );
}
