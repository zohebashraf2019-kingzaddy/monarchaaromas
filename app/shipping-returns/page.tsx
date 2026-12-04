import type { Metadata } from 'next';
import { Policy } from '@/components/Policy';
import { BUSINESS } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Shipping & Return Policy', alternates: { canonical: '/shipping-returns' } };

export default function Page() {
  return (
    <Policy title="Shipping & Returns">
      <h2>Shipping</h2>
      <p>We ship within the United States. Orders over $50 qualify for free shipping where available. Orders under $50 are charged the shipping rate shown at checkout.</p>
      <p>Most orders are prepared within a few business days. You&apos;ll receive a confirmation and tracking information by email once your order ships.</p>
      <h2>Local pickup</h2>
      <p>Choose store pickup at checkout to collect your order in {BUSINESS.pickup}. We&apos;ll message you when it&apos;s ready.</p>
      <h2>Returns & exchanges</h2>
      <p>Because fragrance oils are personal-care products, opened items can&apos;t be returned. If your order arrives damaged or incorrect, contact us within 7 days of delivery with a photo and we&apos;ll make it right.</p>
      <h2>Questions</h2>
      <p>Email {BUSINESS.email} or message us on Instagram or Facebook.</p>
    </Policy>
  );
}
