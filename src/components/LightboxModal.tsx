import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { LookbookEntry } from '../types';

interface LightboxModalProps {
  entries: LookbookEntry[];
  activeIndex: number | null;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
  onShopProduct: (productId: string) => void;
}

export function LightboxModal({
  entries,
  activeIndex,
  onChangeIndex,
  onClose,
  onShopProduct,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % entries.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + entries.length) % entries.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, entries.length, onChangeIndex, onClose]);

  if (activeIndex === null) return null;
  const entry = entries[activeIndex];
  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Look ${entry.lookNumber}`}
    >
      {/* Top Bar */}
      <div className="absolute top-0 right-0 left-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="font-mono text-[11px] tracking-[0.24em] text-[#e6d19a] uppercase">
          Look {entry.lookNumber} / {String(entries.length).padStart(2, '0')} · {entry.angle}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/30 bg-black/60 text-[#f4efe6] hover:border-[#f1d48a] hover:text-[#f1d48a] cursor-pointer"
          aria-label="Close lightbox"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Plate */}
      <div className="relative flex max-h-[78dvh] w-full max-w-4xl items-center justify-center">
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + entries.length) % entries.length)}
          aria-label="Previous look"
          className="absolute left-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/35 bg-black/70 text-[#f1d48a] transition hover:bg-[#d4af37] hover:text-[#080705] sm:left-3 sm:h-11 sm:w-11 lg:-left-14 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          key={entry.src}
          src={entry.src}
          alt={entry.alt}
          className="max-h-[72dvh] w-auto max-w-full rounded-sm border border-[#d4af37]/25 object-contain shadow-[0_30px_100px_rgba(0,0,0,0.9)] sm:max-h-[76dvh]"
        />

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % entries.length)}
          aria-label="Next look"
          className="absolute right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/35 bg-black/70 text-[#f1d48a] transition hover:bg-[#d4af37] hover:text-[#080705] sm:right-3 sm:h-11 sm:w-11 lg:-right-14 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption & Shop Trigger */}
      <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#060606]/90 px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:gap-4 sm:px-8 sm:py-4">
        <div>
          <p className="font-display text-base text-[#f4efe6]">{entry.productName}</p>
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#9b9282] uppercase">
            {entry.angle} · Studio Campaign Plate
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onShopProduct(entry.productId);
          }}
          className="bg-gold-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#080705] uppercase cursor-pointer"
        >
          Shop This Piece
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
