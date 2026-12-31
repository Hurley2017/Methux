import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/format';
import { buildImageSrcSet, toMobileSrc } from '../utils/images';

interface HeroProps {
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

type HeroViewMode = 'reel' | 'front' | 'back';

export function Hero({ products, currency, onSelectProduct }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<HeroViewMode>('reel');
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setReducedMotion(true);
      setViewMode('back');
    }
  }, []);

  const activeProduct = products[activeIndex] ?? products[0];
  const hasVideo = Boolean(activeProduct.video) && !reducedMotion;
  const showingReel = viewMode === 'reel' && hasVideo;

  useEffect(() => {
    setVideoReady(false);
  }, [activeProduct.id, showingReel]);

  const heroImage =
    viewMode === 'back' && activeProduct.images[1]
      ? activeProduct.images[1]
      : activeProduct.images[0];

  useEffect(() => {
    if (isPaused || !isMuted) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, showingReel ? 5600 : 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, isMuted, showingReel, products.length]);

  const badgeLabel = showingReel
    ? 'Studio Reel'
    : heroImage.angle;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#d4af37]/15 bg-[#000000]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle architectural gold grid + radial halo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.4) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />
      <div className="pointer-events-none absolute -top-32 right-0 h-[360px] w-[360px] rounded-full bg-[#d4af37]/[0.11] blur-[110px] sm:h-[640px] sm:w-[640px] sm:blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-12%] h-[280px] w-[280px] rounded-full bg-[#9c7a24]/[0.09] blur-[90px] sm:h-[420px] sm:w-[420px] sm:blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pt-8 pb-14 sm:px-6 sm:pt-10 sm:pb-16 lg:min-h-[calc(100vh-112px)] lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-12">
        {/* Left Editorial Column */}
        <div className="animate-fade-up flex min-w-0 flex-col items-start lg:col-span-6 xl:col-span-7">
          <div className="mb-5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/[0.07] px-3 py-1.5 backdrop-blur-sm sm:mb-6 sm:gap-2.5 sm:px-4">
            <Sparkles className="h-3 w-3 shrink-0 text-[#f1d48a]" />
            <span className="truncate font-mono text-[8.5px] tracking-[0.14em] text-[#f1d48a] uppercase sm:text-[10px] sm:tracking-[0.26em]">
              {BRAND_CONFIG.subtitle}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.25rem,8.5vw,5.4rem)] leading-[0.98] font-medium tracking-[0.05em] text-[#f4efe6] uppercase sm:tracking-[0.06em]">
            Mythos
            <br />
            <span className="font-editorial text-[clamp(2.55rem,9.5vw,6.1rem)] leading-[0.92] font-normal italic tracking-normal text-gold-gradient lowercase">
              meets the
            </span>
            <br />
            Asphalt
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#b2aa9c] sm:mt-6 sm:text-base">
            Born offline in the streets. Cast online in obsidian and gold. Heavyweight
            drop-shoulder graphic tees and contrast-stitch raglans—captured in studio
            stills and live 360° reels straight from our first limited batch.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#shop"
              className="bg-gold-shimmer inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#090806] uppercase sm:px-8 sm:py-4 sm:tracking-[0.22em]"
            >
              Explore Drop 01
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#reels"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#d4af37]/40 bg-transparent px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#f1d48a] uppercase transition hover:border-[#f1d48a] hover:bg-[#d4af37]/10 sm:px-7 sm:py-4 sm:tracking-[0.22em]"
            >
              Watch Reels
            </a>
          </div>

          {/* Drop Highlights Strip */}
          <div className="mt-10 grid w-full max-w-lg grid-cols-3 gap-3 border-t border-white/[0.08] pt-5 sm:mt-12 sm:gap-6 sm:pt-6">
            <div className="min-w-0">
              <p className="font-display text-lg text-[#f1d48a] sm:text-2xl">03</p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#8c8476] uppercase sm:text-[10px] sm:tracking-[0.2em]">
                Flagship Cuts
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-display text-lg text-[#f1d48a] sm:text-2xl">03</p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#8c8476] uppercase sm:text-[10px] sm:tracking-[0.2em]">
                Studio Reels
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-display text-lg text-[#f1d48a] sm:text-2xl">09</p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#8c8476] uppercase sm:text-[10px] sm:tracking-[0.2em]">
                Studio Plates
              </p>
            </div>
          </div>
        </div>

        {/* Right Spotlight Column */}
        <div className="relative min-w-0 px-1.5 sm:px-0 lg:col-span-6 xl:col-span-5">
          <div className="relative mx-auto max-w-[420px]">
            {/* Ambient gilded corner brackets */}
            <div className="pointer-events-none absolute -top-2 -left-2 z-20 h-7 w-7 border-t border-l border-[#d4af37]/75 sm:-top-2.5 sm:-left-2.5 sm:h-9 sm:w-9" />
            <div className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-7 w-7 border-r border-b border-[#d4af37]/75 sm:-right-2.5 sm:-bottom-2.5 sm:h-9 sm:w-9" />

            {/* Subtle gold rim glow */}
            <div className="pointer-events-none absolute -inset-px rounded-sm bg-gradient-to-br from-[#d4af37]/40 via-transparent to-[#d4af37]/25 opacity-60 blur-[1px]" />

            <div className="relative overflow-hidden rounded-sm bg-[#040404]">
              <button
                type="button"
                onClick={() => onSelectProduct(activeProduct)}
                className="group relative block aspect-[2/3] w-full overflow-hidden text-left cursor-pointer"
                aria-label={`${activeProduct.shortName} — Inspect piece`}
              >
                {/* Immediate high-priority poster image serves as LCP while reel streams in */}
                <img
                  key={heroImage.src}
                  src={toMobileSrc(heroImage.src)}
                  srcSet={buildImageSrcSet(heroImage.src)}
                  sizes="(max-width: 1024px) 92vw, 420px"
                  width={1200}
                  height={1800}
                  fetchPriority="high"
                  decoding="async"
                  alt={heroImage.alt}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />
                {showingReel && activeProduct.video && (
                  <video
                    key={activeProduct.video.src}
                    src={activeProduct.video.src}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    onCanPlay={() => setVideoReady(true)}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] ${
                      videoReady ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-black/25" />

                {/* Floating metadata badge */}
                <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#d4af37]/40 bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#f1d48a] uppercase backdrop-blur-md">
                    {activeProduct.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#d9d1c3] uppercase backdrop-blur-md">
                      {showingReel && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d4af37]" />
                      )}
                      {badgeLabel}
                    </span>
                  </div>
                </div>

                {/* Bottom info overlay */}
                <div className="absolute right-0 bottom-0 left-0 p-4 sm:p-5">
                  <div className="flex items-end justify-between gap-3 sm:gap-4">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[9px] tracking-[0.2em] text-[#d4af37] uppercase sm:text-[10px] sm:tracking-[0.24em]">
                        Piece {activeProduct.indexLabel} · {activeProduct.categoryLabel}
                      </p>
                      <h2 className="mt-1 font-display text-lg tracking-[0.06em] text-[#f4efe6] uppercase sm:text-xl">
                        {activeProduct.shortName}
                      </h2>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-base font-medium text-[#f1d48a]">
                        {formatPrice(activeProduct.priceInr, currency)}
                      </p>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#cfc7b8] underline underline-offset-4 transition group-hover:text-[#f1d48a]">
                        Inspect
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Bottom Controls: Switcher + Mute + Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#d4af37]/20 bg-[#090806] px-3.5 py-2.5">
                <div className="flex items-center gap-1">
                  {products.map((product, idx) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition cursor-pointer ${
                        idx === activeIndex
                          ? 'bg-[#d4af37] text-[#080705] font-semibold'
                          : 'text-[#a39a8b] hover:bg-white/[0.06] hover:text-[#f4efe6]'
                      }`}
                    >
                      {product.indexLabel}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {showingReel && (
                    <button
                      type="button"
                      onClick={() => setIsMuted((m) => !m)}
                      aria-label={isMuted ? 'Unmute hero reel' : 'Mute hero reel'}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37]/30 text-[#f1d48a] transition hover:border-[#f1d48a] hover:bg-[#d4af37]/10 cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="h-3 w-3" />
                      ) : (
                        <Volume2 className="h-3 w-3" />
                      )}
                    </button>
                  )}

                  <div className="inline-flex rounded-full border border-[#d4af37]/25 bg-black p-0.5">
                    {(['reel', 'front', 'back'] as HeroViewMode[])
                      .filter((mode) => (mode === 'reel' ? hasVideo : true))
                      .map((mode) => {
                        const active = viewMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setViewMode(mode)}
                            className={`rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase transition cursor-pointer ${
                              active
                                ? 'bg-[#d4af37] text-[#080705] font-semibold'
                                : 'text-[#a9a192] hover:text-[#f4efe6]'
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden justify-center pb-6 lg:flex">
        <a
          href="#shop"
          className="group flex flex-col items-center gap-2 text-[#9b9282] transition hover:text-[#f1d48a]"
          aria-label="Scroll to collection"
        >
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <span className="animate-pulse-line h-9 w-px bg-gradient-to-b from-[#d4af37] to-transparent" />
        </a>
      </div>
    </section>
  );
}
