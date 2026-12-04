'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { BUSINESS } from '@/lib/catalog';
import { useStore } from './StoreProvider';
import { BagIcon, CloseIcon, FacebookIcon, HeartIcon, InstagramIcon, MenuIcon, SearchIcon, TikTokIcon, UserIcon } from './Icons';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/shop?c=women', label: 'Women' },
  { href: '/shop?c=men', label: 'Men' },
  { href: '/shop?c=unisex', label: 'Unisex' },
  { href: '/find-your-scent', label: 'Find Your Scent' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, setDrawerOpen, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [heroDark, setHeroDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onTheme = (e: Event) => setHeroDark((e as CustomEvent<{ dark: boolean }>).detail.dark);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('ma-hero-theme', onTheme);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('ma-hero-theme', onTheme); };
  }, []);
  useEffect(() => { setMenu(false); setSearch(false); }, [pathname]);

  const overHero = isHome && !scrolled;
  const light = overHero && heroDark; // light text over dark hero
  const color = light ? 'text-cream' : 'text-ink';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/shop?q=${encodeURIComponent(q)}`);
    setSearch(false);
  };

  return (
    <>
      <div className="relative z-50 bg-ink px-4 py-2 text-center text-[11px] uppercase tracking-[0.22em] text-champagne">
        Free shipping on orders over $50 · Local pickup in Sparks, NV · <span className="text-cream">Smell expensive. Spend less.</span>
      </div>
      <header className={`sticky top-0 z-50 transition-all duration-500 ${overHero ? 'bg-transparent' : 'bg-cream/90 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md'} ${isHome ? '-mb-16' : ''}`}>
        <div className={`mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 transition-colors duration-700 lg:px-10 ${color}`}>
          <Link href="/" className="flex items-center gap-3" aria-label="Monarcha Aromas home">
            <Image src={light ? '/brand/mark-white.png' : '/brand/mark-black.png'} alt="" width={44} height={37} priority />
            <span className="hidden font-serif text-lg tracking-[0.2em] sm:block">MONARCHA</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="link-underline text-[12px] uppercase tracking-[0.18em]">{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setSearch((s) => !s)} aria-label="Search" className="rounded-full p-2.5 hover:bg-black/5"><SearchIcon /></button>
            <Link href="/account" aria-label="My account" className="hidden rounded-full p-2.5 hover:bg-black/5 sm:block"><UserIcon /></Link>
            <Link href="/shop?c=favorites" aria-label={`Favorites (${wishlist.length})`} className="relative hidden rounded-full p-2.5 hover:bg-black/5 sm:block">
              <HeartIcon />
              {wishlist.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b3263e]" />}
            </Link>
            <button type="button" onClick={() => setDrawerOpen(true)} aria-label={`Shopping bag, ${count} items`} className="relative rounded-full p-2.5 hover:bg-black/5">
              <BagIcon />
              {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-white">{count}</span>}
            </button>
            <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className="rounded-full p-2.5 hover:bg-black/5 xl:hidden"><MenuIcon /></button>
          </div>
        </div>
        {search && (
          <form onSubmit={submit} className="animate-rise border-t border-black/5 bg-cream px-5 py-4 lg:px-10" role="search">
            <div className="mx-auto flex max-w-2xl items-center gap-3">
              <SearchIcon className="text-black/40" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search 47 fragrances…" aria-label="Search fragrances" className="flex-1 bg-transparent py-2 font-serif text-xl text-ink outline-none" />
              <button type="submit" className="rounded-full bg-ink px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-cream">Search</button>
            </div>
          </form>
        )}
      </header>

      {menu && (
        <div className="fixed inset-0 z-[70] bg-ink text-cream" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-16 items-center justify-between px-5">
            <Image src="/brand/mark-white.png" alt="Monarcha Aromas" width={44} height={37} />
            <button type="button" onClick={() => setMenu(false)} aria-label="Close menu" className="p-2.5"><CloseIcon /></button>
          </div>
          <nav className="flex flex-col gap-1 px-8 pt-6" aria-label="Mobile">
            {[...NAV, { href: '/wholesale', label: 'Wholesale & Custom' }, { href: '/contact', label: 'Contact' }, { href: '/account', label: 'My Account' }].map((n, i) => (
              <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="animate-rise font-serif text-3xl leading-[1.5]" style={{ animationDelay: `${i * 40}ms` }}>{n.label}</Link>
            ))}
          </nav>
          <div className="absolute bottom-10 left-8 flex gap-4 text-champagne">
            <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon size={24} /></a>
            <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon size={24} /></a>
            <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><TikTokIcon size={24} /></a>
          </div>
        </div>
      )}
    </>
  );
}
