import { ArrowRight } from 'lucide-react';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/format';
import { buildImageSrcSet, toMobileSrc } from '../utils/images';

interface CraftSpotlightProps {
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

export function CraftSpotlight({ products, currency, onSelectProduct }: CraftSpotlightProps) {
  const spotlights = products.filter((p) => p.spotlight);

  return (
    <section
      id="craft"
      className="relative scroll-mt-20 overflow-x-clip border-y border-[#d4af37]/15 bg-[#040404] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-16 text-center">
          <p className="font-mono text-[10px] tracking-[0.32em] text-[#d4af37] uppercase">
            Construction &amp; Print Study
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#f4efe6] uppercase sm:text-5xl">
            Closer to the{' '}
            <span className="font-editorial italic tracking-normal text-gold-gradient lowercase">
              craft
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#a9a192]">
            High-density graphics, marbled acid wash dyes, and crimson overlock stitchwork—
            built to stand apart in the light and age like a collector piece.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {spotlights.map((product, idx) => {
            const sp = product.spotlight!;
            const image = product.images[sp.imageIndex] ?? product.images[0];
            const reversed = idx % 2 === 1;

            return (
              <div
                key={product.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Photo Side */}
                <div className={`min-w-0 lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="group relative block w-full overflow-hidden rounded-sm border border-[#d4af37]/20 bg-[#020202] text-left cursor-pointer"
                    aria-label={`View ${product.name} details`}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={toMobileSrc(image.src)}
                        srcSet={buildImageSrcSet(image.src)}
                        sizes="(max-width: 1024px) 92vw, 560px"
                        width={640}
                        height={960}
                        loading="lazy"
                        decoding="async"
                        alt={image.alt}
                        className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2 sm:right-4 sm:bottom-4 sm:left-4 sm:gap-3">
                      <span className="min-w-0 font-mono text-[9px] tracking-[0.14em] text-[#e6d19a] uppercase sm:text-[10px] sm:tracking-[0.18em]">
                        {sp.caption}
                      </span>
                      <span className="shrink-0 rounded-full border border-[#d4af37]/40 bg-black/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#f1d48a] uppercase backdrop-blur-md sm:px-3 sm:tracking-[0.2em]">
                        {image.angle}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Editorial Text Side */}
                <div className={`min-w-0 lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
                    {sp.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-tight tracking-[0.05em] text-[#f4efe6] uppercase sm:text-4xl">
                    {sp.heading}
                  </h3>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#b0a89a] sm:text-base">
                    {sp.body}
                  </p>

                  {/* Spec Rows */}
                  <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-white/[0.08] py-6 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.22em] text-[#9c9384] uppercase">
                        Technique
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#e8e1d5]">
                        {product.printTechnique}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.22em] text-[#9c9384] uppercase">
                        Weight &amp; Fit
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#e8e1d5]">
                        {product.gsmNote} · {product.fitNote}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center gap-3 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#f1d48a] uppercase transition hover:bg-[#d4af37] hover:text-[#080705] cursor-pointer"
                    >
                      Inspect Piece
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono text-base text-[#f4efe6]">
                      {formatPrice(product.priceInr, currency)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
