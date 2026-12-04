import type { Metadata } from 'next';
import { GiftBuilder } from '@/components/GiftBuilder';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = { title: 'Gift Bundle Builder', description: 'Build a custom Monarcha Aromas gift set — choose 3 or 5 fragrances in roller or spray sizes.', alternates: { canonical: '/gift-builder' } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Gifting" title="Build a gift they’ll remember">Choose 3 or 5 scents, pick a size, and we&apos;ll pack them in a Monarcha gift bag.</PageHero>
      <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10"><GiftBuilder /></div>
    </>
  );
}
