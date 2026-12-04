import type { ReactNode } from 'react';
import { PageHero } from './PageHero';

export function Policy({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Monarcha Aromas" title={title} />
      <div className="mx-auto max-w-3xl px-5 py-14">
        <p className="rounded-2xl border border-gold/30 bg-white px-5 py-4 text-sm text-black/60">Draft policy for owner review — please confirm details before launch.</p>
        <div className="prose-luxe">{children}</div>
      </div>
    </>
  );
}
