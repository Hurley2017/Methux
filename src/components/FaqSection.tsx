import { ChevronDown, Ruler } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/products';

interface FaqSectionProps {
  onOpenSizeGuide: () => void;
}

export function FaqSection({ onOpenSizeGuide }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-5 border-b border-[#d4af37]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
              Client Care
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#f4efe6] uppercase sm:text-4xl">
              Questions &amp;{' '}
              <span className="font-editorial italic tracking-normal text-gold-gradient lowercase">
                care
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/[0.07] px-5 py-2.5 font-mono text-[10px] tracking-[0.2em] text-[#f1d48a] uppercase transition hover:border-[#f1d48a] hover:bg-[#d4af37]/15 cursor-pointer"
          >
            <Ruler className="h-3.5 w-3.5" />
            Size Guide
          </button>
        </div>

        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:text-[#f1d48a] cursor-pointer"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#d4af37]/75">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-sm tracking-[0.06em] text-[#f4efe6] sm:text-base">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#d4af37] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pl-9 pr-6 text-sm leading-7 text-[#a9a192]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
