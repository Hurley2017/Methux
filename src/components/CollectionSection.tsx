import { ArrowUpRight, Check, Eye, Film, RotateCw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CurrencyCode, GarmentSize, Product, ProductCategory } from '../types';
import { formatPrice } from '../utils/format';
import { buildImageSrcSet, toMobileSrc } from '../utils/images';

interface CollectionSectionProps {
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
  onJoinWaitlist: (email: string) => void;
  waitlistJoined: boolean;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'motorsport', label: 'Motorsport' },
  { id: 'cut-and-sew', label: 'Cut & Sew' },
];

export function CollectionSection({
  products,
  currency,
  onSelectProduct,
  onQuickAdd,
  onJoinWaitlist,
  waitlistJoined,
}: CollectionSectionProps) {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [reelMap, setReelMap] = useState<Record<string, boolean>>({});
  const [waitlistEmail, setWaitlistEmail] = useState('');

  const filtered = useMemo(() => {
    const base =
      category === 'all' ? products : products.filter((p) => p.category === category);
    const list = [...base];
    if (sortBy === 'price-asc') list.sort((a, b) => a.priceInr - b.priceInr);
    if (sortBy === 'price-desc') list.sort((a, b) => b.priceInr - a.priceInr);
    return list;
  }, [products, category, sortBy]);

  const toggleAngle = (id: string) => {
    setReelMap((prev) => ({ ...prev, [id]: false }));
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReel = (id: string) => {
    setReelMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = waitlistEmail.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    onJoinWaitlist(cleaned);
    setWaitlistEmail('');
  };

  return (
    <section id="shop" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#d4af37]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
              Archive Capsule · 01
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#f4efe6] uppercase sm:text-5xl">
              The First <span className="font-editorial italic tracking-normal text-gold-gradient lowercase">drop</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#a9a192]">
              Hover any frame to reveal its reverse artwork or macro angle—or click through
              to inspect every studio plate, measurement, and finish detail.
            </p>
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto lg:justify-end">
            <div className="flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-[#d4af37]/20 bg-[#0d0c0a] p-1 sm:gap-1">
              {CATEGORIES.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? products.length
                    : products.filter((p) => p.category === cat.id).length;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[10px] font-medium tracking-[0.12em] uppercase transition sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em] cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#b88a28] to-[#e7c772] text-[#090806] font-semibold'
                        : 'text-[#afa799] hover:text-[#f4efe6]'
                    }`}
                  >
                    {cat.label}
                    <span className={`ml-1.5 font-mono text-[10px] ${active ? 'text-[#2b2009]' : 'text-[#70695d]'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort products"
              className="rounded-full border border-[#d4af37]/25 bg-[#0d0c0a] px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-[#e6d19a] uppercase outline-none transition hover:border-[#d4af37]/60 focus:border-[#d4af37] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const primaryImg = product.images[0];
            const alternateImg = product.images[1] ?? product.images[0];
            const isFlipped = Boolean(flippedMap[product.id]);
            const isReelActive = Boolean(reelMap[product.id]) && Boolean(product.video);

            return (
              <article
                key={product.id}
                className="group flex flex-col"
              >
                {/* Studio Image / Reel Frame */}
                <div className="relative overflow-hidden rounded-sm border border-[#d4af37]/15 bg-[#030303] transition duration-500 group-hover:border-[#d4af37]/50 group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative block aspect-[2/3] w-full overflow-hidden text-left cursor-pointer"
                    aria-label={`Open ${product.name}`}
                  >
                    {isReelActive && product.video ? (
                      <video
                        src={product.video.src}
                        poster={toMobileSrc(product.video.poster)}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <>
                        {/* Base angle */}
                        <img
                          src={toMobileSrc(primaryImg.src)}
                          srcSet={buildImageSrcSet(primaryImg.src)}
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
                          width={640}
                          height={960}
                          loading="lazy"
                          decoding="async"
                          alt={primaryImg.alt}
                          className={`h-full w-full object-cover object-top transition-all duration-700 ${
                            isFlipped
                              ? 'scale-[1.03] opacity-0'
                              : 'opacity-100 group-hover:scale-[1.03] group-hover:opacity-0'
                          }`}
                        />
                        {/* Alternate / Back angle */}
                        <img
                          src={toMobileSrc(alternateImg.src)}
                          srcSet={buildImageSrcSet(alternateImg.src)}
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
                          width={640}
                          height={960}
                          loading="lazy"
                          decoding="async"
                          alt={alternateImg.alt}
                          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ${
                            isFlipped
                              ? 'scale-100 opacity-100'
                              : 'scale-[1.04] opacity-0 group-hover:scale-100 group-hover:opacity-100'
                          }`}
                        />
                      </>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                  </button>

                  {/* Top Badge + Corner Toggle (kept clear of portrait center) */}
                  <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#d4af37]/35 bg-black/75 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#f1d48a] uppercase backdrop-blur-md">
                      {product.badge}
                    </span>
                    <div className="pointer-events-auto flex items-center gap-2">
                      {product.video && (
                        <button
                          type="button"
                          onClick={() => toggleReel(product.id)}
                          className={`inline-flex min-h-[28px] items-center gap-1 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase backdrop-blur-md transition cursor-pointer ${
                            isReelActive
                              ? 'border-[#d4af37] bg-[#d4af37] text-[#080705] font-semibold'
                              : 'border-white/15 bg-black/75 text-[#f1d48a] hover:border-[#d4af37]/70'
                          }`}
                          aria-label={
                            isReelActive
                              ? `Reel — stop preview for ${product.shortName}`
                              : `Reel — play preview for ${product.shortName}`
                          }
                        >
                          {isReelActive ? (
                            <X className="h-3 w-3" />
                          ) : (
                            <Film className="h-3 w-3" />
                          )}
                          Reel
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleAngle(product.id)}
                        className="inline-flex min-h-[28px] items-center gap-1 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#e8e1d5] uppercase backdrop-blur-md transition hover:border-[#d4af37]/60 hover:text-[#f1d48a] cursor-pointer"
                        aria-label={`${isFlipped ? primaryImg.angle : alternateImg.angle === 'Back Graphic' ? 'Back' : alternateImg.angle} — switch angle for ${product.shortName}`}
                      >
                        <RotateCw className="h-3 w-3" />
                        {isFlipped
                          ? primaryImg.angle
                          : alternateImg.angle === 'Back Graphic'
                            ? 'Back'
                            : alternateImg.angle}
                      </button>
                    </div>
                  </div>

                  {/* Quick-Add Size Bar on Hover */}
                  <div className="absolute right-0 bottom-0 left-0 translate-y-2 border-t border-[#d4af37]/25 bg-[#080705]/92 px-3.5 py-3 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-sm:static max-sm:translate-y-0 max-sm:opacity-100">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[9px] tracking-[0.24em] text-[#c7b483] uppercase">
                        Quick Add Size
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.18em] text-[#f4efe6] uppercase hover:text-[#f1d48a] cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        Details
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => onQuickAdd(product, size)}
                          className="rounded-sm border border-[#d4af37]/25 bg-[#12100c] py-2 font-mono text-[11px] font-medium text-[#f4efe6] transition hover:border-[#f1d48a] hover:bg-[#d4af37] hover:text-[#080705] cursor-pointer"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left group/title cursor-pointer"
                    >
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#9b9282] uppercase">
                        {product.indexLabel} · {product.categoryLabel}
                      </p>
                      <h3 className="mt-1 font-display text-lg tracking-[0.04em] text-[#f4efe6] transition group-hover/title:text-[#f1d48a]">
                        {product.name}
                      </h3>
                    </button>

                    <div className="shrink-0 text-right">
                      <p className="font-mono text-base font-medium text-[#f1d48a]">
                        {formatPrice(product.priceInr, currency)}
                      </p>
                      {product.compareAtInr && (
                        <p className="font-mono text-[11px] text-[#9a9182] line-through">
                          {formatPrice(product.compareAtInr, currency)}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#a9a192]">
                    {product.tagline}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-3.5 w-3.5 rounded-full border border-white/25"
                        style={{
                          background: product.swatchAccentHex
                            ? `linear-gradient(135deg, ${product.swatchHex} 50%, ${product.swatchAccentHex} 50%)`
                            : product.swatchHex,
                        }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] tracking-[0.12em] text-[#8f8779]">
                        {product.colorway}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.18em] text-[#d4af37] uppercase transition hover:text-[#f6e3ad] cursor-pointer"
                    >
                      Inspect
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Drop 02 Early Access Teaser */}
        <div className="relative mt-20 overflow-hidden rounded-sm border border-[#d4af37]/25 bg-gradient-to-br from-[#0e0c08] via-[#090806] to-[#110e07] p-8 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#d4af37]/10 blur-[90px]" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
                Incoming Archive · Drop 02
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-[0.06em] text-[#f4efe6] uppercase sm:text-3xl">
                More Silhouettes Entering the Vault
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a9a192]">
                Additional offline releases are being shot and prepared for online drop.
                Leave your email for private early access before public release.
              </p>
            </div>

            {waitlistJoined ? (
              <div className="inline-flex items-center gap-3 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#f1d48a] uppercase">
                <Check className="h-4 w-4" />
                You&apos;re on the Drop 02 List
              </div>
            ) : (
              <form
                onSubmit={handleWaitlistSubmit}
                className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email for Drop 02 early access"
                  className="flex-1 rounded-full border border-[#d4af37]/25 bg-black/70 px-5 py-3.5 text-sm text-[#f4efe6] placeholder:text-[#70695d] outline-none transition focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  className="bg-gold-shimmer shrink-0 rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#080705] uppercase cursor-pointer"
                >
                  Notify Me
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
