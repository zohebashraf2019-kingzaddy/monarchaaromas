'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CloseIcon } from './Icons';

export interface Photo { src: string; alt: string; w: number; h: number }

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, photos.length]);

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 lg:gap-5 [&>*]:mb-3 lg:[&>*]:mb-5">
        {photos.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-2xl" aria-label={`Open photo: ${p.alt}`}>
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width:768px) 50vw, 33vw" className="h-auto w-full transition duration-700 group-hover:scale-105" />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={() => setOpen(null)}>
          <button type="button" aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white" onClick={() => setOpen(null)}><CloseIcon /></button>
          <button type="button" aria-label="Previous photo" className="absolute left-3 rounded-full bg-white/10 p-3 text-white" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + photos.length) % photos.length); }}><ArrowLeft /></button>
          <div className="relative h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open].src} alt={photos[open].alt} fill sizes="90vw" className="object-contain" />
          </div>
          <button type="button" aria-label="Next photo" className="absolute right-3 rounded-full bg-white/10 p-3 text-white" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % photos.length); }}><ArrowRight /></button>
        </div>
      )}
    </>
  );
}
