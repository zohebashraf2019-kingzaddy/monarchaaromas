import type { Metadata } from 'next';
import { Catalog } from '@/components/Catalog';
import { PageHero } from '@/components/PageHero';
import { FRAGRANCES } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Shop All Fragrances — Women, Men & Unisex',
  description: `Browse all ${FRAGRANCES.length} Monarcha Aromas designer-inspired fragrance oils. 10 ml roller $10 · 30 ml roller $25 · 50 ml spray $45. Free shipping over $50.`,
  alternates: { canonical: '/shop' },
};

const TABS = ['all', 'women', 'men', 'unisex', 'new', 'favorites'] as const;
type Tab = (typeof TABS)[number];

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ c?: string; q?: string }> }) {
  const sp = await searchParams;
  const tab: Tab = (TABS as readonly string[]).includes(sp.c ?? '') ? (sp.c as Tab) : 'all';
  return (
    <>
      <PageHero eyebrow="Discover Your Signature Scent" title="The Fragrance Catalog">
        {FRAGRANCES.length} luxury-inspired fragrance oils — search, filter by collection or mood, save favorites and add straight to your bag.
      </PageHero>
      <div className="mx-auto max-w-[1400px] px-5 pb-24 lg:px-10">
        <Catalog key={`${tab}-${sp.q ?? ''}`} initialTab={tab} initialQuery={sp.q ?? ''} />
      </div>
    </>
  );
}
