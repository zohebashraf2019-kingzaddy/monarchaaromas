import type { Metadata } from 'next';
import { Policy } from '@/components/Policy';
import { BUSINESS } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } };

export default function Page() {
  return (
    <Policy title="Privacy Policy">
      <p>This policy explains how Monarcha Aromas collects and uses information when you visit our website or place an order.</p>
      <h2>Information we collect</h2>
      <ul><li>Contact and shipping details you provide at checkout or in forms.</li><li>Order history and preferences.</li><li>Basic analytics about how the site is used (pages viewed, device type).</li></ul>
      <h2>Payments</h2>
      <p>Payments are processed securely by Square. We never see or store your full card details.</p>
      <h2>How we use it</h2>
      <ul><li>To fulfill and deliver your orders.</li><li>To answer questions and requests.</li><li>To send marketing emails if you subscribe — you can unsubscribe at any time.</li></ul>
      <h2>Your cart & favorites</h2>
      <p>Your bag and favorites are saved in your own browser so they&apos;re there when you come back.</p>
      <h2>Contact</h2>
      <p>Questions about privacy? Email {BUSINESS.email}.</p>
    </Policy>
  );
}
