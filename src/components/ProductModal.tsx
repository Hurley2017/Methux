import { ArrowLeft, Check, Minus, Pause, Play, Plus, Ruler, ShieldCheck, ShoppingBag, Truck, Volume2, VolumeX, X, ZoomIn } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CurrencyCode, GarmentSize, Product } from '../types';
import { formatPrice } from '../utils/format';
import { buildImageSrcSet, toMobileSrc } from '../utils/images';

interface ProductModalProps {
  product: Product | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (product: Product, size: GarmentSize, quantity: number, openCart?: boolean) => void;
  onOpenSizeGuide: () => void;
}

type InfoTab = 'details' | 'care' | 'shipping';

export function ProductModal({
  product,
  currency,
  onClose,
  onAddToCart,
  onOpenSizeGuide,
}: ProductModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [showingVideo, setShowingVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<InfoTab>('details');
  const [zoomed, setZoomed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setShowingVideo(Boolean(product.video));
      setIsPlaying(true);
      setIsMuted(true);
      setVideoProgress(0);
      setVideoReady(false);
      setSelectedSize('L');
      setQuantity(1);
      setActiveTab('details');
      setZoomed(false);
      if (mobileScrollRef.current) {
        mobileScrollRef.current.scrollTop = 0;
      }
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeImage = product.images[selectedImageIdx] ?? product.images[0];
  const discountPct = product.compareAtInr
    ? Math.round(((product.compareAtInr - product.priceInr) / product.compareAtInr) * 100)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#060606] lg:flex-row lg:items-center lg:justify-center lg:bg-transparent lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      {/* Desktop Backdrop (hidden on mobile full-page view) */}
      <div
        className="hidden lg:absolute lg:inset-0 lg:block lg:bg-black/88 lg:backdrop-blur-md"
        onClick={onClose}
      />

      {/* Mobile Sticky Top Header */}
      <header className="relative z-30 flex shrink-0 items-center justify-between gap-2 border-b border-[#d4af37]/20 bg-[#060606]/95 px-3 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#d4af37]/25 bg-[#0e0c09] px-3 font-mono text-[10px] tracking-[0.16em] text-[#f1d48a] uppercase transition hover:border-[#f1d48a] cursor-pointer"
          aria-label="Back to collection"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <div className="min-w-0 flex-1 px-1 text-center">
          <p className="truncate font-display text-xs tracking-[0.1em] text-[#f4efe6] uppercase">
            {product.shortName}
          </p>
          <p className="truncate font-mono text-[9px] tracking-[0.18em] text-[#d4af37] uppercase">
            {product.sku}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0e0c09] text-[#f4efe6] transition hover:border-[#d4af37]/60 hover:text-[#f1d48a] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      {/* Main Content Container: Full-page scroll on mobile, centered split modal on desktop */}
      <div
        ref={mobileScrollRef}
        className="relative grid min-h-0 flex-1 grid-cols-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-[#060606] lg:max-h-[92dvh] lg:w-full lg:max-w-5xl lg:flex-none lg:grid-cols-12 lg:overflow-hidden lg:rounded-sm lg:border lg:border-[#d4af37]/30 lg:bg-[#090807] lg:shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
      >
        {/* Desktop Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="hidden lg:absolute lg:top-4 lg:right-4 lg:z-30 lg:flex lg:h-10 lg:w-10 lg:items-center lg:justify-center lg:rounded-full lg:border lg:border-[#d4af37]/30 lg:bg-black/75 lg:text-[#f4efe6] lg:backdrop-blur-md lg:transition lg:hover:border-[#f1d48a] lg:hover:text-[#f1d48a] lg:cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Multi-angle Studio Gallery + Reel */}
        <div className="flex min-w-0 flex-col bg-[#020202] lg:col-span-6 lg:max-h-[92dvh]">
          <div className="relative flex-1 overflow-hidden">
            {showingVideo && product.video ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black sm:aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[540px]">
                {/* Instant poster image underneath so media never looks blank while video loads */}
                <img
                  src={toMobileSrc(product.video.poster)}
                  srcSet={buildImageSrcSet(product.video.poster)}
                  sizes="(max-width: 1024px) 100vw, 512px"
                  alt={product.name}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <video
                  ref={videoRef}
                  src={product.video.src}
                  poster={toMobileSrc(product.video.poster)}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onCanPlay={() => setVideoReady(true)}
                  onTimeUpdate={() => {
                    const el = videoRef.current;
                    if (el && el.duration) {
                      setVideoProgress((el.currentTime / el.duration) * 100);
                    }
                  }}
                  onClick={() => {
                    const el = videoRef.current;
                    if (!el) return;
                    if (el.paused) {
                      el.play().then(() => setIsPlaying(true)).catch(() => {});
                    } else {
                      el.pause();
                      setIsPlaying(false);
                    }
                  }}
                  className={`absolute inset-0 h-full w-full cursor-pointer object-cover object-top transition-opacity duration-300 ${
                    videoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />

                {/* Top Reel Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#f1d48a] uppercase backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d4af37]" />
                    Studio Reel · {product.video.durationLabel}
                  </span>
                </div>

                {/* Bottom Controls */}
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const el = videoRef.current;
                      if (!el) return;
                      if (el.paused) {
                        el.play().then(() => setIsPlaying(true)).catch(() => {});
                      } else {
                        el.pause();
                        setIsPlaying(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#f4efe6] uppercase backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#f1d48a] cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#f1d48a] uppercase backdrop-blur-md transition hover:border-[#d4af37] cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                    {isMuted ? 'Sound Off' : 'Sound On'}
                  </button>
                </div>

                {/* Gold progress bar */}
                <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-[#b88a28] via-[#f1d48a] to-[#d4af37] transition-[width] duration-150 ease-linear"
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="group relative block aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[540px] cursor-zoom-in"
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              >
                <img
                  key={activeImage.src}
                  src={toMobileSrc(activeImage.src)}
                  srcSet={buildImageSrcSet(activeImage.src)}
                  sizes="(max-width: 1024px) 100vw, 512px"
                  alt={activeImage.alt}
                  className={`h-full w-full object-cover object-top transition-transform duration-500 ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
                <div className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#e6d19a] uppercase backdrop-blur-md">
                  <ZoomIn className="h-3 w-3" />
                  {zoomed ? 'Reset' : activeImage.angle}
                </div>
              </button>
            )}
          </div>

          {/* Thumbnail strip (Reel + all still plates) */}
          {(product.video || product.images.length > 1) && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/[0.08] bg-[#070605] p-3">
              {product.video && (
                <button
                  type="button"
                  onClick={() => {
                    setShowingVideo(true);
                    setVideoReady(false);
                    setIsPlaying(true);
                    setZoomed(false);
                  }}
                  className={`relative h-20 w-14 shrink-0 overflow-hidden rounded-sm border transition cursor-pointer ${
                    showingVideo
                      ? 'border-[#d4af37] ring-1 ring-[#d4af37]/50'
                      : 'border-white/10 opacity-75 hover:opacity-100'
                  }`}
                  aria-label="Play studio reel video"
                >
                  <img
                    src={toMobileSrc(product.video.poster)}
                    alt={`${product.shortName} reel preview`}
                    className="h-full w-full object-cover object-top opacity-70"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45">
                    <Play className="h-4 w-4 text-[#f1d48a]" fill="currentColor" />
                    <span className="mt-0.5 font-mono text-[8px] tracking-[0.16em] text-[#f1d48a] uppercase">
                      Reel
                    </span>
                  </div>
                </button>
              )}

              {product.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => {
                    setShowingVideo(false);
                    setSelectedImageIdx(idx);
                    setZoomed(false);
                  }}
                  className={`relative h-20 w-14 shrink-0 overflow-hidden rounded-sm border transition cursor-pointer ${
                    !showingVideo && idx === selectedImageIdx
                      ? 'border-[#d4af37] ring-1 ring-[#d4af37]/50'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View ${img.angle}`}
                >
                  <img src={toMobileSrc(img.src)} alt={img.alt} className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="flex min-w-0 flex-col bg-[#060606] p-5 pb-8 sm:p-8 lg:col-span-6 lg:max-h-[92dvh] lg:overflow-y-auto lg:bg-[#090807] lg:pb-8">
          <div className="lg:pr-10">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#d4af37] uppercase">
              {product.sku} · {product.categoryLabel}
            </p>
            <h2 className="mt-2 font-display text-2xl leading-tight tracking-[0.04em] text-[#f4efe6] sm:text-3xl">
              {product.name}
            </h2>
            <p className="mt-2 text-xs text-[#a9a192]">{product.colorway} · {product.editionLabel}</p>
          </div>

          {/* Price */}
          <div className="mt-5 flex items-baseline gap-3 border-b border-white/[0.08] pb-5">
            <span className="font-mono text-2xl font-medium text-[#f1d48a]">
              {formatPrice(product.priceInr, currency)}
            </span>
            {product.compareAtInr && (
              <>
                <span className="font-mono text-sm text-[#70695d] line-through">
                  {formatPrice(product.compareAtInr, currency)}
                </span>
                <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#f1d48a]">
                  -{discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#beb6a8]">{product.description}</p>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#c7b483] uppercase">
                Select Size: <strong className="text-[#f4efe6]">{selectedSize}</strong>
              </span>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#d4af37] uppercase underline underline-offset-4 hover:text-[#f6e3ad] cursor-pointer"
              >
                <Ruler className="h-3 w-3" />
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-sm border py-3 font-mono text-xs font-medium tracking-[0.1em] transition cursor-pointer ${
                      active
                        ? 'border-[#f1d48a] bg-gradient-to-br from-[#c1912c] to-[#f1d48a] text-[#090806] font-semibold'
                        : 'border-[#d4af37]/25 bg-[#12100d] text-[#e5ddd0] hover:border-[#d4af37]/65'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[10px] text-[#847c6e]">
              {product.fitNote} · {product.gsmNote}
            </p>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="flex h-12 w-full shrink-0 items-center justify-between rounded-full border border-[#d4af37]/25 bg-[#100e0b] px-2 sm:h-[52px] sm:w-32">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#d8d0c2] hover:bg-white/[0.06] hover:text-[#f1d48a] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-sm text-[#f4efe6]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#d8d0c2] hover:bg-white/[0.06] hover:text-[#f1d48a] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize, quantity, true);
                onClose();
              }}
              className="bg-gold-shimmer flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#080705] uppercase sm:w-auto sm:flex-1 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">
                Add to Bag · {formatPrice(product.priceInr * quantity, currency)}
              </span>
            </button>
          </div>

          {/* Trust Micro-Row */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-sm border border-white/[0.07] bg-[#0e0c09] p-3.5 sm:grid-cols-2 sm:gap-3">
            <div className="flex items-center gap-2.5 text-[11px] text-[#c7bfb0]">
              <Truck className="h-4 w-4 shrink-0 text-[#d4af37]" />
              <span>Free India shipping ₹1,999+</span>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] text-[#c7bfb0]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#d4af37]" />
              <span>7-day size exchange</span>
            </div>
          </div>

          {/* Details / Care / Shipping Tabs */}
          <div className="mt-6">
            <div className="no-scrollbar flex gap-4 overflow-x-auto border-b border-white/[0.08] sm:gap-6">
              {(['details', 'care', 'shipping'] as InfoTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative pb-3 font-mono text-[10px] tracking-[0.22em] uppercase transition cursor-pointer ${
                    activeTab === tab ? 'text-[#f1d48a]' : 'text-[#877f71] hover:text-[#d8d0c2]'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute right-0 bottom-0 left-0 h-px bg-[#d4af37]" />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 text-xs leading-relaxed text-[#b2aa9c]">
              {activeTab === 'details' && (
                <ul className="space-y-2">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === 'care' && (
                <ul className="space-y-2">
                  {product.careInstructions.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === 'shipping' && (
                <div className="space-y-2">
                  <p>
                    Orders are packed straight from our studio batch and dispatched within
                    24–48 business hours once confirmed.
                  </p>
                  <p>
                    Complimentary shipping across India on orders of ₹1,999 or more. Flat
                    ₹149 shipping applies on smaller orders.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Purchase Bar (always within thumb reach) */}
      <div className="relative z-30 flex shrink-0 items-center gap-3 border-t border-[#d4af37]/25 bg-[#090806]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="shrink-0">
          <p className="font-mono text-[9px] tracking-[0.18em] text-[#a9a192] uppercase">
            Size {selectedSize} × {quantity}
          </p>
          <p className="font-mono text-sm font-semibold text-[#f1d48a]">
            {formatPrice(product.priceInr * quantity, currency)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onAddToCart(product, selectedSize, quantity, true);
            onClose();
          }}
          className="bg-gold-shimmer flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#080705] uppercase cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">Add to Bag</span>
        </button>
      </div>
    </div>
  );
}
