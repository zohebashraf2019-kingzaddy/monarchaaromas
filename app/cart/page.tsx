'use client';

import Link from 'next/link';
import { CartSummary } from '@/components/CheckoutView';
import { useStore } from '@/components/StoreProvider';

export default function CartPage() {
  const { lines } = useStore();
  return (
    <div className="mx-auto max-w-[900px] px-5 py-14">
      <p className="eyebrow">Your bag</p>
      <h1 className="h-display mt-2 text-5xl">Shopping Bag</h1>
      {lines.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-black/60">Your bag is empty.</p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-cream">Explore All Scents</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <CartSummary />
          <Link href="/checkout" className="block rounded-full bg-ink py-5 text-center text-[12px] uppercase tracking-[0.22em] text-cream hover:bg-gold">Continue to secure checkout</Link>
          <Link href="/shop" className="block text-center text-sm underline underline-offset-4">Keep shopping</Link>
        </div>
      )}
    </div>
  );
}
