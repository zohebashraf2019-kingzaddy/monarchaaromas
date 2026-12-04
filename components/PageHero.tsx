import type { ReactNode } from 'react';

export function PageHero({ eyebrow, title, children, dark = false }: { eyebrow: string; title: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <section className={`${dark ? 'bg-ink text-cream' : 'bg-bone'} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(216,191,138,0.25),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-20 lg:px-10 lg:pt-24">
        <p className={`text-[11px] uppercase tracking-luxe ${dark ? 'text-champagne' : 'text-gold'}`}>{eyebrow}</p>
        <h1 className="h-display mt-3 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        {children && <div className={`mt-5 max-w-2xl text-lg ${dark ? 'text-cream/70' : 'text-black/60'}`}>{children}</div>}
      </div>
    </section>
  );
}
