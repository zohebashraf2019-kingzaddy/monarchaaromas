import type { Metadata } from 'next';
import { Policy } from '@/components/Policy';
import { BUSINESS, DISCLAIMER } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Terms & Conditions', alternates: { canonical: '/terms' } };

export default function Page() {
  return (
    <Policy title="Terms & Conditions">
      <h2>Products</h2>
      <p>{DISCLAIMER} Designer names are used only to describe the scent profile that inspired each Monarcha Aromas fragrance.</p>
      <p>Fragrance oils contain almond oil unless an alternative is requested. Patch-test on a small area of skin before full use and discontinue if irritation occurs.</p>
      <h2>Pricing & orders</h2>
      <p>Prices are listed in US dollars and may change without notice. We reserve the right to cancel orders affected by pricing errors or availability.</p>
      <h2>Promotions</h2>
      <p>Promo codes are subject to their stated terms, may have expiration dates or minimum purchases, and can&apos;t be combined unless noted.</p>
      <h2>Contact</h2>
      <p>{BUSINESS.name} · {BUSINESS.city} · {BUSINESS.email}</p>
    </Policy>
  );
}
