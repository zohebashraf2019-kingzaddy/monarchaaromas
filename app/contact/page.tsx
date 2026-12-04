import type { Metadata } from 'next';
import { InquiryForm } from '@/components/InquiryForm';
import { PageHero } from '@/components/PageHero';
import { FacebookIcon, InstagramIcon, MailIcon, PinIcon, TikTokIcon } from '@/components/Icons';
import { BUSINESS } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Contact Us', description: 'Questions about a scent, an order or a custom gift? Contact Monarcha Aromas in Reno / Sparks, NV by email, Instagram, Facebook or TikTok.', alternates: { canonical: '/contact' } };

export default function Contact() {
  const channels = [
    { icon: <MailIcon />, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
    { icon: <InstagramIcon />, label: 'Instagram', value: '@monarchaaromas', href: BUSINESS.instagram },
    { icon: <FacebookIcon />, label: 'Facebook', value: 'Monarcha Aromas', href: BUSINESS.facebook },
    { icon: <TikTokIcon />, label: 'TikTok', value: '@monarcha.aromas', href: BUSINESS.tiktok },
    { icon: <PinIcon />, label: 'Local pickup', value: BUSINESS.pickup, href: '/shipping-returns' },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="We’d love to hear from you">Scent questions, order help or a custom request — orders and inquiries are also welcome by direct message.</PageHero>
      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:px-10">
        <ul className="space-y-3">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="card-lift flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-black/5">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-champagne">{c.icon}</span>
                <span><span className="block text-[11px] uppercase tracking-[0.2em] text-black/50">{c.label}</span><span className="font-serif text-xl">{c.value}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <InquiryForm
          subject="Website inquiry — Monarcha Aromas"
          cta="Send message"
          fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'topic', label: 'Topic', type: 'select', full: true, options: ['Scent recommendation', 'Order question', 'Almond-free request', 'Custom gift', 'Other'] },
            { name: 'message', label: 'Message', type: 'textarea', required: true },
          ]}
        />
      </section>
    </>
  );
}
