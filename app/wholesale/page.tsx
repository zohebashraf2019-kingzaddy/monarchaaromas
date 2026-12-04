import type { Metadata } from 'next';
import Image from 'next/image';
import { InquiryForm } from '@/components/InquiryForm';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = { title: 'Wholesale, Bulk & Custom Gift Orders', description: 'Party favors, wedding & event gifts, corporate gifting and wholesale fragrance oil orders from Monarcha Aromas in Reno / Sparks, NV.', alternates: { canonical: '/wholesale' } };

export default function Wholesale() {
  return (
    <>
      <PageHero eyebrow="Wholesale & Custom Orders" title="Scent for every celebration">
        Wedding favors, baby showers, birthdays, corporate gifts or boutique wholesale — tell us what you have in mind and we&apos;ll put together a quote.
      </PageHero>
      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:px-10">
        <div className="space-y-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image src="/images/gallery/gift-bags.jpg" alt="Monarcha Aromas fragrances in organza gift bags" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <ul className="space-y-3 text-sm text-black/70">
            <li>✦ Custom gift orders &amp; party favors</li>
            <li>✦ Bulk pricing for events and teams</li>
            <li>✦ Wholesale for boutiques &amp; salons</li>
            <li>✦ Local pickup in Sparks or shipping available</li>
          </ul>
        </div>
        <InquiryForm
          subject="Wholesale / Custom Order Inquiry — Monarcha Aromas"
          cta="Request a quote"
          fields={[
            { name: 'name', label: 'Full name', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'type', label: 'Order type', type: 'select', required: true, options: ['Custom gift order', 'Event / party favors', 'Corporate gifting', 'Wholesale / retail', 'Other'] },
            { name: 'qty', label: 'Estimated quantity', type: 'number', placeholder: 'e.g. 50' },
            { name: 'date', label: 'Needed by', type: 'date' },
            { name: 'sizes', label: 'Preferred sizes', type: 'select', options: ['10 ml rollers', '30 ml rollers', '50 ml sprays', 'Mix of sizes', 'Not sure yet'] },
            { name: 'fulfillment', label: 'Pickup or shipping', type: 'select', options: ['Pickup — Sparks, NV', 'Shipping'] },
            { name: 'details', label: 'Tell us about your order (scents, packaging, budget)', type: 'textarea', required: true },
          ]}
        />
      </section>
    </>
  );
}
