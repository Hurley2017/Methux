import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SIZE_CHART } from '../data/products';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Size Guide">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      <div className="animate-modal-in relative max-h-[90dvh] w-full max-w-lg overflow-x-hidden overflow-y-auto rounded-sm border border-[#d4af37]/30 bg-[#090807] p-5 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#d8d0c2] hover:border-[#d4af37]/50 hover:text-[#f1d48a] cursor-pointer"
          aria-label="Close size guide"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-[10px] tracking-[0.28em] text-[#d4af37] uppercase">
          Oversized Drop-Shoulder Fit
        </p>
        <h2 className="mt-2 font-display text-2xl tracking-[0.08em] text-[#f4efe6] uppercase">
          Size Guide
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#a9a192]">
          Measured flat with intentional boxy volume. Go true to size for the studio
          lookbook drape, or size down one step for a closer fit.
        </p>

        <div className="mt-5 flex justify-end">
          <div className="inline-flex rounded-full border border-[#d4af37]/25 bg-black p-0.5">
            {(['in', 'cm'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`rounded-full px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition cursor-pointer ${
                  unit === u ? 'bg-[#d4af37] text-[#080705] font-semibold' : 'text-[#a9a192]'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-sm border border-[#d4af37]/15">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#d4af37]/20 bg-[#110f0b] font-mono text-[10px] tracking-[0.2em] text-[#e6d19a] uppercase">
              <tr>
                <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Size</th>
                <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Chest</th>
                <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Length</th>
                <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Shoulder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] font-mono text-[#ddd5c7]">
              {SIZE_CHART.map((row) => (
                <tr key={row.size} className="hover:bg-white/[0.02]">
                  <td className="px-2.5 py-2.5 font-semibold text-[#f1d48a] sm:px-4 sm:py-3">{row.size}</td>
                  <td className="whitespace-nowrap px-2.5 py-2.5 sm:px-4 sm:py-3">{unit === 'in' ? row.chestIn : row.chestCm}</td>
                  <td className="whitespace-nowrap px-2.5 py-2.5 sm:px-4 sm:py-3">{unit === 'in' ? row.lengthIn : row.lengthCm}</td>
                  <td className="whitespace-nowrap px-2.5 py-2.5 sm:px-4 sm:py-3">{unit === 'in' ? row.shoulderIn : row.shoulderCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 font-mono text-[10px] text-[#7c7467]">
          Standard garment measurement tolerance ±0.5 in (1.2 cm).
        </p>
      </div>
    </div>
  );
}
