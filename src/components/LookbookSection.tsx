import { Maximize2 } from 'lucide-react';
import type { LookbookEntry } from '../types';
import { buildImageSrcSet, toMobileSrc } from '../utils/images';

interface LookbookSectionProps {
  entries: LookbookEntry[];
  onOpenLightbox: (index: number) => void;
}

export function LookbookSection({ entries, onOpenLightbox }: LookbookSectionProps) {
  return (
    <section id="lookbook" className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-[#d4af37]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
              Studio Campaign · 09 Plates
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#f4efe6] uppercase sm:text-5xl">
              The{' '}
              <span className="font-editorial italic tracking-normal text-gold-gradient lowercase">
                lookbook
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9f9687] sm:text-right">
            Shot against pure obsidian to preserve every wash grain, puff print shadow,
            and seam stitch. Tap any frame to expand full-screen.
          </p>
        </div>

        {/* 3x3 Balanced Editorial Gallery */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-3">
          {entries.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onOpenLightbox(idx)}
              className={`group relative min-w-0 overflow-hidden rounded-sm border border-white/[0.07] bg-[#030303] text-left transition duration-500 hover:border-[#d4af37]/55 cursor-pointer ${
                idx === 1 ? 'md:row-span-1' : ''
              }`}
              aria-label={`Open look ${entry.lookNumber}: ${entry.productName} ${entry.angle}`}
            >
              <div className="aspect-[2/3] w-full overflow-hidden">
                <img
                  src={toMobileSrc(entry.src)}
                  srcSet={buildImageSrcSet(entry.src)}
                  sizes="(max-width: 768px) 46vw, 390px"
                  width={640}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  alt={entry.alt}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

              <div className="absolute top-3 right-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full border border-[#d4af37]/40 bg-black/70 text-[#f1d48a] opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>

              <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#d4af37] uppercase">
                    Look {entry.lookNumber}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#f4efe6] line-clamp-1">
                    {entry.productName}
                  </p>
                </div>
                <span className="hidden shrink-0 font-mono text-[9px] tracking-[0.18em] text-[#b9b0a1] uppercase sm:inline">
                  {entry.angle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
