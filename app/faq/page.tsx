import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { BUSINESS, DISCLAIMER } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Frequently Asked Questions', description: 'Sizes, prices, ingredients, almond-free options, shipping and pickup — answers to common Monarcha Aromas questions.', alternates: { canonical: '/faq' } };

const FAQS: [string, string][] = [
  ['What sizes do you offer?', 'Every fragrance comes as a 10 ml roller ($10), a 30 ml roller ($25) or a 50 ml spray ($45).'],
  ['What are your fragrances made with?', 'Our scents are oil-based — blended with fragrance oils and almond oil for a smooth, skin-close wear.'],
  ['I have an almond allergy. Can I still order?', 'Yes. Alternatives to almond oil are available — just let us know in your order notes or send us a message before ordering.'],
  ['Are these the original designer perfumes?', DISCLAIMER + ' Monarcha Aromas creates its own fragrance oils inspired by the scent profiles people love.'],
  ['Do you ship?', 'Yes, shipping is available, and orders over $50 ship free where available.'],
  ['Can I pick up locally?', 'Yes — choose store pickup at checkout to collect your order in Vista, Sparks, NV.'],
  ['Which scent should I choose?', 'Try our Find Your Signature Scent quiz, or start with a few 10 ml rollers to sample. You can also message us for a personal recommendation.'],
  ['Do you take custom or bulk orders?', 'Absolutely — we do custom gift orders, party favors and wholesale. Visit our Wholesale & Custom Orders page to request a quote.'],
  ['How do I apply oils?', 'Roll onto pulse points — wrists, neck, behind the ears. Oils develop with your body heat; reapply or layer for more presence.'],
];

export default function FAQ() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <>
      <PageHero eyebrow="Help" title="Frequently asked questions" />
      <div className="mx-auto max-w-3xl px-5 py-14">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group border-b border-black/10 py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-2xl">
              {q}<span className="text-gold transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-black/65">{a}</p>
          </details>
        ))}
        <p className="mt-10 text-sm text-black/60">Still have questions? <Link href="/contact" className="underline">Contact us</Link> or email <a className="underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.</p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
