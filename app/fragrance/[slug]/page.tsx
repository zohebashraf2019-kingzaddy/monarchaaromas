import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BottleTile } from '@/components/BottleTile';
import { ProductCard } from '@/components/ProductCard';
import { PurchasePanel } from '@/components/PurchasePanel';
import { COLLECTION_LABEL, COLLECTION_TITLE, DISCLAIMER, FRAGRANCES, MOOD_LABEL, SIZES, getFragrance, related, squareUrl } from '@/lib/catalog';
import { ENV_BY_ID } from '@/lib/environments';
import { SITE_URL } from '@/lib/site';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return FRAGRANCES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const f = getFragrance(slug);
  if (!f) return {};
  const title = `Inspired by ${f.inspiredBy} — Fragrance Oil`;
  const description = `Monarcha Aromas fragrance oil inspired by ${f.inspiredBy}. ${COLLECTION_LABEL[f.collection]}'s collection · 10 ml roller $10, 30 ml roller $25, 50 ml spray $45. Free shipping over $50, pickup in Sparks NV.`;
  return {
    title,
    description,
    alternates: { canonical: `/fragrance/${f.slug}` },
    openGraph: { title, description, images: f.image ? [{ url: f.image, width: 640, height: 640 }] : undefined },
  };
}

export default async function FragrancePage({ params }: { params: Params }) {
  const { slug } = await params;
  const f = getFragrance(slug);
  if (!f) notFound();
  const env = ENV_BY_ID[f.env];
  const rel = related(f, 4);

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Monarcha Aromas — Inspired by ${f.inspiredBy}`,
    image: f.image ? [`${SITE_URL}${f.image}`] : undefined,
    description: `Fragrance oil inspired by ${f.inspiredBy}. ${DISCLAIMER}`,
    brand: { '@type': 'Brand', name: 'Monarcha Aromas' },
    category: 'Health & Beauty > Personal Care > Cosmetics > Perfume & Cologne',
    sku: f.slug,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: SIZES[0].price,
      highPrice: SIZES[SIZES.length - 1].price,
      offerCount: SIZES.length,
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/fragrance/${f.slug}`,
    },
  };
  const crumbsLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Shop', item: `${SITE_URL}/shop` },
      { '@type': 'ListItem', position: 2, name: COLLECTION_TITLE[f.collection], item: `${SITE_URL}/shop?c=${f.collection}` },
      { '@type': 'ListItem', position: 3, name: f.inspiredBy, item: `${SITE_URL}/fragrance/${f.slug}` },
    ],
  };

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${env.bg[0]}, ${env.bg[1]} 60%, ${env.bg[2]})`, color: env.text }}>
        <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(ellipse 50% 60% at 30% 50%, ${env.glow}, transparent 70%)` }} aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 py-14 lg:grid-cols-[1.1fr_1fr] lg:px-10 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-[11px] uppercase tracking-[0.2em]" style={{ color: env.muted }}>
              <Link href="/shop" className="hover:underline">Shop</Link> / <Link href={`/shop?c=${f.collection}`} className="hover:underline">{COLLECTION_TITLE[f.collection]}</Link> / <span>{f.inspiredBy}</span>
            </nav>
            <div className="group relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl">
              {f.image ? (
                <Image src={f.image} alt={`Ingredient artwork for the Monarcha Aromas fragrance inspired by ${f.inspiredBy}`} fill priority sizes="(max-width:1024px) 100vw, 55vw" className="cursor-zoom-in object-cover transition duration-700 group-hover:scale-125" />
              ) : (
                <BottleTile f={f} />
              )}
              <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">Hover to zoom</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {['/images/gallery/sizes-10-30-50.jpg', '/images/gallery/roller-lineup.jpg', '/images/gallery/gift-bags.jpg'].map((src) => (
                <div key={src} className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image src={src} alt="Monarcha Aromas bottles and packaging" fill sizes="20vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:pt-12">
            <p className="text-[11px] uppercase tracking-luxe" style={{ color: env.accent }}>{env.name} · {COLLECTION_LABEL[f.collection]}{f.isNew ? ' · New' : ''}</p>
            <p className="mt-4 font-serif italic" style={{ color: env.muted }}>Inspired by</p>
            <h1 className="font-serif text-5xl font-light leading-none md:text-6xl">{f.inspiredBy}</h1>
            <p className="mt-5 max-w-lg leading-relaxed" style={{ color: env.muted }}>
              A Monarcha Aromas fragrance oil inspired by {f.inspiredBy}. Hand-blended with premium fragrance oils and almond oil for a smooth, skin-close wear — almond-free alternatives available on request.
            </p>
            {f.moods.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {f.moods.map((m) => (
                  <span key={m} className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.16em]" style={{ borderColor: `${env.accent}66`, color: env.accent }}>{MOOD_LABEL[m]}</span>
                ))}
              </div>
            )}
            <PurchasePanel slug={f.slug} dark={env.dark} accent={env.accent} squareHref={squareUrl(f)} isNew={!!f.isNew} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:grid-cols-3 lg:px-10">
        {[
          ['Fragrance details', 'Detailed top, heart and base notes for this scent are coming soon from Monarcha Aromas. Want to know more before you buy? Send us a message — we love helping you choose.'],
          ['How to wear', 'Roll onto pulse points — wrists, neck and behind the ears. Oils sit close to the skin and develop with your body heat. Layer for more projection.'],
          ['Shipping & pickup', 'Free shipping on orders over $50, where available. Prefer local? Choose store pickup in Vista, Sparks NV at checkout.'],
        ].map(([t, d]) => (
          <div key={t} className="border-t border-black/10 pt-6">
            <p className="font-serif text-2xl">{t}</p>
            <p className="mt-3 text-sm leading-relaxed text-black/60">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-20 lg:px-10" aria-labelledby="related">
        <h2 id="related" className="h-display text-4xl">You may also love</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {rel.map((r) => <ProductCard key={r.slug} f={r} />)}
        </div>
        <p className="mt-12 text-center text-xs text-black/50">{DISCLAIMER}</p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }} />
    </>
  );
}
