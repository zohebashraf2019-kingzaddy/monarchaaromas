import type { Metadata } from 'next';
import { FragranceFinder } from '@/components/FragranceFinder';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Find Your Signature Scent — Fragrance Quiz',
  description: 'Answer six quick questions about the moods, seasons and moments you love and get matched with Monarcha Aromas fragrance oils.',
  alternates: { canonical: '/find-your-scent' },
};

export default function FinderPage() {
  return (
    <>
      <PageHero eyebrow="Interactive Finder" title={<>Find Your <em className="text-gold">Signature Scent</em></>}>
        Sweet or fresh, romantic or bold — tell us what you love and we&apos;ll match you with scents from our collection.
      </PageHero>
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10"><FragranceFinder /></div>
    </>
  );
}
