import type { Metadata } from 'next';
import Image from 'next/image';
import { InquiryForm } from '@/components/InquiryForm';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = { title: 'Gift Cards', description: 'Give the gift of scent with a Monarcha Aromas gift card.', alternates: { canonical: '/gift-cards' } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Gift Cards" title="Give the gift of scent">Let them choose their own signature — a Monarcha Aromas gift card.</PageHero>
      <section className="mx-auto grid max-w-[1400px] items-start gap-10 px-5 py-14 lg:grid-cols-2 lg:px-10">
        <div>
          <div className="relative mx-auto aspect-[1.6] max-w-lg overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-[#2a1d0e] to-[#7a5a28] p-8 text-cream shadow-2xl">
            <Image src="/brand/logo-white.png" alt="Monarcha Aromas" width={140} height={120} className="h-auto w-28" />
            <p className="absolute bottom-8 left-8 font-serif text-2xl">Gift Card</p>
            <p className="absolute bottom-8 right-8 text-[11px] uppercase tracking-luxe text-champagne">$25 · $50 · $100</p>
          </div>
          <p className="mx-auto mt-6 max-w-lg rounded-2xl border border-gold/30 bg-white p-4 text-sm text-black/60"><strong>Demonstration:</strong> digital gift cards can be sold instantly through Square eGift Cards once enabled in the owner&apos;s Square Dashboard. Until then, request one below and we&apos;ll send it personally.</p>
        </div>
        <InquiryForm
          subject="Gift card request — Monarcha Aromas"
          cta="Request gift card"
          fields={[
            { name: 'amount', label: 'Amount', type: 'select', required: true, options: ['$25', '$50', '$75', '$100'] },
            { name: 'from', label: 'Your name', required: true },
            { name: 'email', label: 'Your email', type: 'email', required: true },
            { name: 'to', label: 'Recipient name', required: true },
            { name: 'toEmail', label: 'Recipient email', type: 'email' },
            { name: 'message', label: 'Gift message', type: 'textarea' },
          ]}
        />
      </section>
    </>
  );
}
