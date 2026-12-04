import type { Metadata } from 'next';
import { CheckoutView } from '@/components/CheckoutView';

export const metadata: Metadata = { title: 'Secure Checkout', robots: { index: false } };

export default async function Checkout({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const sp = await searchParams;
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
      <p className="eyebrow">Secure checkout</p>
      <h1 className="h-display mt-2 text-5xl">Checkout</h1>
      <div className="mt-10"><CheckoutView success={sp.status === 'success'} /></div>
    </div>
  );
}
