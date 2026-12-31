import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/format';

interface SearchOverlayProps {
  open: boolean;
  products: Product[];
  currency: CurrencyCode;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchOverlay({
  open,
  products,
  currency,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.colorway.toLowerCase().includes(q) ||
        p.printTechnique.toLowerCase().includes(q),
    );
  }, [products, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-12 sm:px-4 sm:pt-24" role="dialog" aria-modal="true" aria-label="Search archive">
      <div className="absolute inset-0 bg-black/88 backdrop-blur-md" onClick={onClose} />

      <div className="animate-modal-in relative w-full max-w-2xl overflow-hidden rounded-sm border border-[#d4af37]/30 bg-[#090807] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#d4af37]/20 px-5 py-4">
          <Search className="h-4.5 w-4.5 text-[#d4af37]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SF-24, acid wash, raglan, motorsport..."
            aria-label="Search products"
            className="flex-1 bg-transparent text-sm text-[#f4efe6] placeholder:text-[#70695d] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#b9b0a1] hover:border-[#d4af37]/50 hover:text-[#f1d48a] cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-12 text-center font-mono text-xs tracking-[0.16em] text-[#8f8779] uppercase">
              No pieces matched &ldquo;{query}&rdquo;
            </p>
          ) : (
            <ul className="space-y-2">
              {results.map((prod) => (
                <li key={prod.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(prod);
                      onClose();
                    }}
                    className="group flex w-full items-center gap-4 rounded-sm border border-transparent p-2.5 text-left transition hover:border-[#d4af37]/30 hover:bg-white/[0.03] cursor-pointer"
                  >
                    <img
                      src={prod.images[0].src}
                      alt={prod.name}
                      className="h-18 w-13 shrink-0 rounded-sm object-cover object-top bg-black"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-[#d4af37] uppercase">
                        {prod.categoryLabel}
                      </p>
                      <p className="mt-0.5 truncate font-display text-sm text-[#f4efe6] group-hover:text-[#f1d48a]">
                        {prod.name}
                      </p>
                      <p className="truncate text-xs text-[#8f8779]">{prod.colorway}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-sm text-[#f1d48a]">
                        {formatPrice(prod.priceInr, currency)}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#70695d] group-hover:text-[#f1d48a]" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
