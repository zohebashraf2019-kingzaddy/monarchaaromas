import Image from 'next/image';
import Link from 'next/link';
import { BUSINESS, DISCLAIMER } from '@/lib/catalog';
import { FacebookIcon, InstagramIcon, MailIcon, TikTokIcon } from './Icons';
import { NewsletterForm } from './NewsletterForm';

const COLS = [
  { title: 'Shop', links: [['/shop', 'All Scents'], ['/shop?c=women', 'Women'], ['/shop?c=men', 'Men'], ['/shop?c=unisex', 'Unisex'], ['/shop?c=new', 'New Arrivals'], ['/best-sellers', 'Most Loved'], ['/gift-cards', 'Gift Cards']] },
  { title: 'Discover', links: [['/find-your-scent', 'Find Your Scent'], ['/gift-builder', 'Gift Bundle Builder'], ['/gallery', 'Gallery & Reels'], ['/about', 'Our Story'], ['/wholesale', 'Wholesale & Custom Orders']] },
  { title: 'Help', links: [['/contact', 'Contact Us'], ['/faq', 'FAQs'], ['/shipping-returns', 'Shipping & Returns'], ['/account', 'My Account'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms & Conditions']] },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Image src="/brand/logo-white.png" alt="Monarcha Aromas" width={200} height={171} className="h-auto w-44" />
            <p className="mt-5 max-w-sm font-serif text-xl italic text-champagne">{BUSINESS.tagline}</p>
            <p className="mt-2 max-w-sm text-sm text-cream/60">{BUSINESS.description}</p>
            <div className="mt-6 flex gap-3">
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-cream/20 p-2.5 transition hover:border-champagne hover:text-champagne"><InstagramIcon /></a>
              <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-cream/20 p-2.5 transition hover:border-champagne hover:text-champagne"><FacebookIcon /></a>
              <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="rounded-full border border-cream/20 p-2.5 transition hover:border-champagne hover:text-champagne"><TikTokIcon /></a>
              <a href={`mailto:${BUSINESS.email}`} aria-label="Email" className="rounded-full border border-cream/20 p-2.5 transition hover:border-champagne hover:text-champagne"><MailIcon /></a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-[11px] uppercase tracking-luxe text-champagne">{c.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                  {c.links.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-cream">{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-8 border-t border-cream/10 pt-10 md:grid-cols-2">
          <div>
            <p className="font-serif text-2xl">Join the Monarcha list</p>
            <p className="mt-1 text-sm text-cream/60">New scents, restocks and members-only offers — plus 10% off your first order.</p>
          </div>
          <NewsletterForm dark />
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">{DISCLAIMER}</p>
          <p>© {new Date().getFullYear()} Monarcha Aromas · {BUSINESS.city} · <a href={`mailto:${BUSINESS.email}`} className="underline">{BUSINESS.email}</a></p>
        </div>
        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.3em] text-cream/30">Website redesign demonstration by Nexora Digital LLC</p>
      </div>
    </footer>
  );
}
