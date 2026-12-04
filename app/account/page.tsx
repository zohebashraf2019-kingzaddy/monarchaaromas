'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/components/StoreProvider';
import { FRAGRANCES } from '@/lib/catalog';

export default function Account() {
  const { wishlist } = useStore();
  const [user, setUser] = useState<string | null>(null);
  const favs = FRAGRANCES.filter((f) => wishlist.includes(f.slug));
  const signIn = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUser(String(new FormData(e.currentTarget).get('email') ?? ''));
  };
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
      <p className="eyebrow">My Account</p>
      <h1 className="h-display mt-2 text-5xl">{user ? 'Welcome back' : 'Sign in'}</h1>
      <p className="mt-3 max-w-xl rounded-2xl border border-gold/30 bg-white p-4 text-sm text-black/60"><strong>Demonstration portal.</strong> Live accounts (order history, tracking, saved addresses, one-tap reorder) connect to the Square Customer Directory and Orders API at launch.</p>
      {!user ? (
        <form onSubmit={signIn} className="mt-8 grid max-w-md gap-3">
          <input name="email" type="email" required placeholder="Email" aria-label="Email" className="field" />
          <input name="password" type="password" required placeholder="Password" aria-label="Password" className="field" />
          <button type="submit" className="rounded-full bg-ink py-4 text-[12px] uppercase tracking-[0.2em] text-cream">Sign in</button>
          <p className="text-center text-sm text-black/50">New here? Create an account at checkout.</p>
        </form>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ['Order history', 'No orders yet — your Square orders will appear here.'],
            ['Saved addresses', 'Add a shipping address for faster checkout.'],
            ['Member offer', 'Use WELCOME10 for 10% off your first order.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-white p-6 ring-1 ring-black/5"><p className="font-serif text-2xl">{t}</p><p className="mt-2 text-sm text-black/60">{d}</p></div>
          ))}
        </div>
      )}
      <h2 className="h-display mt-16 text-4xl">Your favorites</h2>
      {favs.length === 0 ? (
        <p className="mt-4 text-black/60">Tap the heart on any fragrance to save it. <Link href="/shop" className="underline">Browse scents</Link></p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{favs.map((f) => <ProductCard key={f.slug} f={f} />)}</div>
      )}
    </div>
  );
}
