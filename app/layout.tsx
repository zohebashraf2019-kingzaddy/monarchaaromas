import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer, NewsletterPopup, RevealObserver, Toast } from '@/components/Overlays';
import { BUSINESS } from '@/lib/catalog';
import { SITE_URL } from '@/lib/site';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Monarcha Aromas — Luxury-Inspired Fragrance Oils | Reno & Sparks, NV', template: '%s | Monarcha Aromas' },
  description: 'Smell expensive. Spend less. 47 premium designer-inspired fragrance oils for women, men and unisex — 10 ml & 30 ml rollers and 50 ml sprays. Local pickup in Sparks, NV and shipping available.',
  keywords: ['fragrance oils', 'inspired perfume', 'perfume oil Reno', 'Sparks NV perfume', 'roll on perfume', 'designer inspired fragrance', 'Monarcha Aromas'],
  openGraph: { type: 'website', siteName: 'Monarcha Aromas', images: [{ url: '/images/gallery/roller-lineup.jpg', width: 1600, height: 1600, alt: 'Monarcha Aromas roller bottle collection' }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.png', apple: '/icon.png' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: '#0b0a09', width: 'device-width', initialScale: 1 };

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: BUSINESS.name,
  description: BUSINESS.description,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-black.png`,
  image: `${SITE_URL}/images/gallery/roller-lineup.jpg`,
  email: BUSINESS.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Sparks', addressRegion: 'NV', addressCountry: 'US' },
  areaServed: ['Reno, NV', 'Sparks, NV', 'United States'],
  sameAs: [BUSINESS.instagram, BUSINESS.facebook, BUSINESS.tiktok, BUSINESS.square],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Toast />
          <NewsletterPopup />
          <RevealObserver />
        </StoreProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
