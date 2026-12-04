import type { Metadata } from 'next';
import { GalleryGrid, type Photo } from '@/components/GalleryGrid';
import { PageHero } from '@/components/PageHero';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/Icons';
import { BUSINESS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Gallery & Reels',
  description: 'Photos and reels from Monarcha Aromas — roller lineups, 10/30/50 ml bottles, gift bags and more. Follow @monarchaaromas.',
  alternates: { canonical: '/gallery' },
};

const PHOTOS: Photo[] = [
  { src: '/images/gallery/roller-lineup.jpg', alt: 'Nine Monarcha Aromas roller bottles lined up on a wooden table', w: 1600, h: 1600 },
  { src: '/images/gallery/sizes-10-30-50.jpg', alt: 'Monarcha Aromas 10 ml roller, 30 ml roller and 50 ml spray', w: 1137, h: 1600 },
  { src: '/images/gallery/gift-bags.jpg', alt: 'Fragrances packed in blue organza gift bags', w: 900, h: 1600 },
  { src: '/images/gallery/gift-bag-in-hand.jpg', alt: 'A Monarcha Aromas gift bag held in hand', w: 1200, h: 1600 },
  { src: '/images/gallery/sizes-closeup.jpg', alt: 'Close-up of 10 ml, 30 ml and 50 ml bottles', w: 643, h: 609 },
  { src: '/images/gallery/available-scents-menu.jpg', alt: 'Monarcha Aromas available scents menu', w: 1193, h: 932 },
  { src: '/images/gallery/available-scents-full.jpg', alt: 'Full available scents list by Women, Men and Unisex', w: 1224, h: 1290 },
  { src: '/images/products/baccarat-rouge-540.jpg', alt: 'Ingredient artwork — saffron, amber and woods', w: 640, h: 640 },
  { src: '/images/products/lost-cherry.jpg', alt: 'Ingredient artwork — cherries, almond and white flowers', w: 640, h: 640 },
  { src: '/images/products/yum-boujee-marshmallow.jpg', alt: 'Ingredient artwork — marshmallow, strawberries and cream', w: 640, h: 640 },
  { src: '/images/products/jo-malone-wood-sage-sea-salt.jpg', alt: 'Ingredient artwork — sage, sea salt and driftwood', w: 640, h: 640 },
  { src: '/images/products/valentino.jpg', alt: 'Ingredient artwork — red rose, vanilla and amber', w: 640, h: 640 },
];

const REELS = [
  { kind: 'instagram' as const, id: 'DgfFKfCBNue' },
  { kind: 'instagram' as const, id: 'DexeF5CP1Qg' },
  { kind: 'instagram' as const, id: 'DeVd6ikRKQR' },
  { kind: 'tiktok' as const, id: '7691349295622130958' },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="@monarchaaromas" title="Gallery & Reels">
        A peek inside the studio — fresh blends, bottle lineups and gift-ready packaging.
      </PageHero>
      <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
        <div className="flex items-end justify-between">
          <h2 className="h-display text-4xl">Reels</h2>
          <div className="flex gap-2">
            <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-black/15 p-2.5 hover:bg-white"><InstagramIcon /></a>
            <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="rounded-full border border-black/15 p-2.5 hover:bg-white"><TikTokIcon /></a>
            <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-black/15 p-2.5 hover:bg-white"><FacebookIcon /></a>
          </div>
        </div>
        <div className="no-scrollbar -mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
          {REELS.map((r) => (
            <div key={r.id} className="w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 lg:w-auto">
              <iframe
                src={r.kind === 'instagram' ? `https://www.instagram.com/reel/${r.id}/embed` : `https://www.tiktok.com/embed/v2/${r.id}`}
                title={r.kind === 'instagram' ? 'Monarcha Aromas Instagram reel' : 'Monarcha Aromas TikTok video'}
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                className="h-[560px] w-full border-0"
              />
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] px-5 pb-24 lg:px-10">
        <h2 className="h-display mb-8 text-4xl">Photos</h2>
        <GalleryGrid photos={PHOTOS} />
        <div className="mt-14 rounded-3xl bg-ink p-10 text-center text-cream">
          <p className="font-serif text-3xl">Tag us in your Monarcha moment</p>
          <p className="mt-2 text-cream/60">Share your scent on Instagram or TikTok with @monarchaaromas</p>
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-champagne px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] text-ink"><InstagramIcon size={16} /> Follow on Instagram</a>
        </div>
      </section>
    </>
  );
}
