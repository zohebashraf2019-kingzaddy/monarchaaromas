import Image from 'next/image';
import Link from 'next/link';
import { CinematicHero } from '@/components/CinematicHero';
import { ProductCard } from '@/components/ProductCard';
import { BottleTile } from '@/components/BottleTile';
import { BUSINESS, COLLECTION_TITLE, DISCLAIMER, FRAGRANCES, SIZES, byCollection, mostLoved, newArrivals, type Collection } from '@/lib/catalog';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/Icons';

const MOODS = ['Sweet & Gourmand', 'Fresh & Clean', 'Floral & Romantic', 'Woody & Earthy', 'Warm & Spicy', 'Bold & Sophisticated', 'Everyday Wear', 'Special Occasions'];

const COLLECTION_ART: Record<Collection, string[]> = {
  women: ['/images/products/mademoiselle.jpg', '/images/products/pink-pu-y.jpg', '/images/products/delina.jpg'],
  men: ['/images/products/imagination.jpg', '/images/products/creed-aventus.jpg', '/images/products/gucci-black.jpg'],
  unisex: ['/images/products/baccarat-rouge-540.jpg', '/images/products/lost-cherry.jpg', '/images/products/yum-pistachio-gelato.jpg'],
};

export default function Home() {
  const loved = mostLoved(8);
  const fresh = newArrivals();
  return (
    <>
      <CinematicHero />

      {/* mood marquee */}
      <div className="overflow-hidden border-y border-black/10 bg-ink py-4 text-champagne" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-serif text-xl italic">
          {[...MOODS, ...MOODS].map((m, i) => <span key={i} className="flex items-center gap-10">{m}<span className="text-xs not-italic text-cream/40">✦</span></span>)}
        </div>
      </div>

      {/* collections */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10" aria-labelledby="collections">
        <div data-reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The Collections</p>
            <h2 id="collections" className="h-display mt-3 text-5xl md:text-6xl">Three worlds of scent.</h2>
          </div>
          <p className="max-w-md text-black/60">{FRAGRANCES.length} designer-inspired fragrance oils, curated for every personality, mood and occasion.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {(['women', 'men', 'unisex'] as Collection[]).map((c, i) => (
            <Link key={c} href={`/shop?c=${c}`} data-reveal style={{ transitionDelay: `${i * 120}ms` }} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-ink">
              {COLLECTION_ART[c].map((src, j) => (
                <Image key={src} src={src} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className={`object-cover transition-all duration-[1400ms] ease-out group-hover:scale-110 ${j === 0 ? 'opacity-100 group-hover:opacity-0' : j === 1 ? 'opacity-0 group-hover:opacity-100' : 'hidden'}`} />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-cream">
                <p className="text-[11px] uppercase tracking-luxe text-champagne">{byCollection(c).length} scents</p>
                <p className="mt-2 font-serif text-5xl font-light">{COLLECTION_TITLE[c]}</p>
                <span className="mt-5 inline-flex items-center gap-2 border-b border-champagne/60 pb-1 text-[12px] uppercase tracking-[0.2em] transition group-hover:gap-4">Explore Collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* promotional */}
      <section className="relative overflow-hidden bg-ink py-28 text-cream">
        <Image src="/images/gallery/roller-lineup.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div data-reveal className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
          <p className="eyebrow text-champagne">Monarcha Aromas</p>
          <h2 className="h-display mt-4 max-w-3xl text-5xl md:text-7xl">Luxury-Inspired Fragrances. <em className="text-champagne">Uniquely Yours.</em></h2>
          <p className="mt-6 max-w-xl text-lg text-cream/70">Discover our collection of {FRAGRANCES.length} designer-inspired fragrances, carefully curated for every personality, mood, and occasion. Whether you prefer something sweet, bold, fresh, or sophisticated, find a fragrance that feels uniquely yours.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-magnetic rounded-full bg-champagne px-8 py-4 text-[12px] uppercase tracking-[0.22em] text-ink">Explore All Scents</Link>
            <Link href="/find-your-scent" className="rounded-full border border-cream/40 px-8 py-4 text-[12px] uppercase tracking-[0.22em] hover:bg-white/10">Find My Fragrance</Link>
            <Link href="/shop?c=new" className="rounded-full border border-cream/40 px-8 py-4 text-[12px] uppercase tracking-[0.22em] hover:bg-white/10">Shop New Arrivals</Link>
          </div>
        </div>
      </section>

      {/* most loved */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10" aria-labelledby="loved">
        <div data-reveal className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Most Loved</p>
            <h2 id="loved" className="h-display mt-3 text-5xl">Customer favorites</h2>
            <p className="mt-2 text-sm text-black/55">Ranked by popularity on our Square store.</p>
          </div>
          <Link href="/best-sellers" className="link-underline hidden text-[12px] uppercase tracking-[0.2em] sm:block">View all</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {loved.map((f) => <ProductCard key={f.slug} f={f} />)}
        </div>
      </section>

      {/* new arrivals */}
      <section className="bg-bone py-24" aria-labelledby="new">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 lg:grid-cols-2 lg:px-10">
          <div data-reveal>
            <p className="eyebrow">Just Arrived</p>
            <h2 id="new" className="h-display mt-3 text-5xl md:text-6xl">New to the collection</h2>
            <p className="mt-5 max-w-md text-black/60">Two new men&apos;s fragrances have joined the Monarcha lineup. Reserve yours in any size — message us or add to your bag.</p>
            <Link href="/shop?c=new" className="btn-magnetic mt-8 inline-block rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.22em] text-cream">Shop New Arrivals</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {fresh.map((f, i) => (
              <Link key={f.slug} href={`/fragrance/${f.slug}`} data-reveal style={{ transitionDelay: `${i * 140}ms` }} className="card-lift relative block aspect-[3/4] overflow-hidden rounded-3xl">
                <BottleTile f={f} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* sizes */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-10" aria-labelledby="sizes">
        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image src="/images/gallery/sizes-10-30-50.jpg" alt="Monarcha Aromas bottles in 10 ml, 30 ml and 50 ml sizes" fill sizes="(max-width:1024px) 100vw, 50vw" className="img-reveal object-cover" />
        </div>
        <div data-reveal>
          <p className="eyebrow">Choose your ritual</p>
          <h2 id="sizes" className="h-display mt-3 text-5xl">Three sizes. One signature.</h2>
          <p className="mt-4 max-w-md text-black/60">Every scent is available as a travel-ready roller or a full spray — blended with fragrance oils and almond oil, with almond-free alternatives on request.</p>
          <div className="mt-8 space-y-3">
            {SIZES.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-2xl border border-black/10 bg-white px-6 py-5">
                <div>
                  <p className="font-serif text-2xl">{s.label}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/50">{s.format}</p>
                </div>
                <p className="font-serif text-3xl text-gold">${s.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* brand story */}
      <section className="relative overflow-hidden bg-ink py-32 text-center text-cream" aria-labelledby="story">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(216,191,138,0.18),transparent_60%)]" />
        <div data-reveal className="relative mx-auto max-w-3xl px-5">
          <Image src="/brand/mark-white.png" alt="" width={120} height={100} className="flutter mx-auto opacity-90" />
          <h2 id="story" className="h-display mt-8 text-5xl md:text-7xl">Every Scent Tells a Story. <em className="text-champagne">Discover Yours.</em></h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/70">Discover a world of luxury-inspired fragrance oils designed to complement your individuality. From timeless classics to bold modern favorites, Monarcha Aromas brings together a collection of scents for every mood, personality, and occasion.</p>
          <Link href="/about" className="mt-10 inline-block border-b border-champagne/60 pb-1 text-[12px] uppercase tracking-[0.22em] text-champagne">Our Story</Link>
        </div>
      </section>

      {/* finder CTA */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10">
        <div data-reveal className="grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2b1406] via-[#6b3511] to-[#c47a2c] text-cream md:grid-cols-[1.2fr_1fr]">
          <div className="p-10 md:p-16">
            <p className="text-[11px] uppercase tracking-luxe text-champagne">Interactive Finder</p>
            <h2 className="h-display mt-3 text-5xl md:text-6xl">Find Your Signature Scent</h2>
            <p className="mt-4 max-w-md text-cream/75">Answer five quick questions about the moods, moments and seasons you love — we&apos;ll match you with fragrances from our collection.</p>
            <Link href="/find-your-scent" className="btn-magnetic mt-8 inline-block rounded-full bg-cream px-8 py-4 text-[12px] uppercase tracking-[0.22em] text-ink">Start the Finder</Link>
          </div>
          <div className="relative min-h-[320px]">
            <Image src="/images/products/baccarat-rouge-540.jpg" alt="" fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover opacity-90 mix-blend-luminosity" />
          </div>
        </div>
      </section>

      {/* gallery preview */}
      <section className="bg-bone py-24" aria-labelledby="gallery">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">@monarchaaromas</p>
              <h2 id="gallery" className="h-display mt-3 text-5xl">From our studio</h2>
            </div>
            <div className="flex gap-2">
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm hover:bg-white"><InstagramIcon size={16} /> Instagram</a>
              <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm hover:bg-white"><TikTokIcon size={16} /> TikTok</a>
              <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm hover:bg-white sm:flex"><FacebookIcon size={16} /> Facebook</a>
            </div>
          </div>
          <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
            {[
              ['/images/gallery/roller-lineup.jpg', 'Row of Monarcha Aromas roller bottles', 'md:col-span-2 md:row-span-2'],
              ['/images/gallery/gift-bags.jpg', 'Fragrances packed in organza gift bags', 'row-span-2'],
              ['/images/gallery/sizes-closeup.jpg', '10 ml, 30 ml and 50 ml bottles', ''],
              ['/images/gallery/gift-bag-in-hand.jpg', 'Gift bag held in hand', ''],
            ].map(([src, alt, cls]) => (
              <Link key={src} href="/gallery" data-reveal className={`group relative overflow-hidden rounded-2xl ${cls}`}>
                <Image src={src} alt={alt} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* gifting + review */}
      <section className="mx-auto grid max-w-[1400px] gap-5 px-5 py-24 lg:grid-cols-2 lg:px-10">
        <div data-reveal className="relative overflow-hidden rounded-3xl bg-ink p-10 text-cream md:p-14">
          <p className="text-[11px] uppercase tracking-luxe text-champagne">Gifting & Events</p>
          <p className="h-display mt-3 text-4xl md:text-5xl">Build a gift. Or order for a crowd.</p>
          <p className="mt-4 max-w-md text-cream/70">Bundle favorites into a gift set, request custom party favors, or ask about wholesale and bulk orders.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/gift-builder" className="rounded-full bg-champagne px-6 py-3 text-[12px] uppercase tracking-[0.2em] text-ink">Gift Bundle Builder</Link>
            <Link href="/wholesale" className="rounded-full border border-cream/40 px-6 py-3 text-[12px] uppercase tracking-[0.2em]">Wholesale & Custom</Link>
          </div>
        </div>
        <figure data-reveal className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-10 md:p-14">
          <p className="eyebrow">Customer love</p>
          <blockquote className="mt-4 font-serif text-4xl leading-tight md:text-5xl">“Smells so good all day long.”</blockquote>
          <figcaption className="mt-6 text-sm text-black/55">— Monarcha Aromas customer, via Facebook</figcaption>
          <p className="mt-6 text-xs text-black/40">Reviews & ratings can sync from Square or Google once connected.</p>
        </figure>
      </section>

      <p className="px-5 pb-12 text-center text-xs text-black/45">{DISCLAIMER}</p>
    </>
  );
}
