import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <Image src="/brand/mark-black.png" alt="" width={110} height={92} className="flutter mx-auto" />
      <h1 className="h-display mt-8 text-5xl">This page has flown away</h1>
      <p className="mt-3 text-black/60">Let&apos;s find you something beautiful instead.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-cream">Explore All Scents</Link>
    </div>
  );
}
