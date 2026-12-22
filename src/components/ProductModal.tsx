import { Check, Minus, Pause, Play, Plus, Ruler, ShieldCheck, ShoppingBag, Truck, Volume2, VolumeX, X, ZoomIn } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CurrencyCode, GarmentSize, Product } from '../types';
import { formatPrice } from '../utils/format';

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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setShowingVideo(Boolean(product.video));
      setIsPlaying(true);
      setIsMuted(true);
      setVideoProgress(0);
      setSelectedSize('L');
      setQuantity(1);
      setActiveTab('details');
      setZoomed(false);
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
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="absolute inset-0 bg-black/88 backdrop-blur-md" onClick={onClose} />

      <div className="animate-modal-in relative grid max-h-[94vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-sm border border-[#d4af37]/30 bg-[#090807] shadow-[0_30px_90px_rgba(0,0,0,0.9)] lg:grid-cols-12 lg:overflow-hidden">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/30 bg-black/75 text-[#f4efe6] backdrop-blur-md transition hover:border-[#f1d48a] hover:text-[#f1d48a] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Multi-angle Studio Gallery + Reel */}
        <div className="flex flex-col bg-[#020202] lg:col-span-6 lg:max-h-[92vh]">
          <div className="relative flex-1 overflow-hidden">
            {showingVideo && product.video ? (
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-black lg:aspect-auto lg:h-full lg:min-h-[540px]">
                <video
                  ref={videoRef}
                  src={product.video.src}
                  poster={product.video.poster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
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
                  className="h-full w-full cursor-pointer object-cover object-top"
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
                className="group relative block aspect-[2/3] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[540px] cursor-zoom-in"
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              >
                <img
                  key={activeImage.src}
                  src={activeImage.src}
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
            <div className="flex gap-2 overflow-x-auto border-t border-white/[0.08] bg-[#070605] p-3">
              {product.video && (
                <button
                  type="button"
                  onClick={() => {
                    setShowingVideo(true);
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
                    src={product.video.poster}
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
                  <img src={img.src} alt={img.alt} className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="flex flex-col p-6 sm:p-8 lg:col-span-6 lg:max-h-[92vh] lg:overflow-y-auto">
          <div className="pr-10">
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
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="flex h-12 shrink-0 items-center justify-between rounded-full border border-[#d4af37]/25 bg-[#100e0b] px-2 sm:w-32">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#d8d0c2] hover:bg-white/[0.06] hover:text-[#f1d48a] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-sm text-[#f4efe6]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#d8d0c2] hover:bg-white/[0.06] hover:text-[#f1d48a] cursor-pointer"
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
              className="bg-gold-shimmer flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full px-6 text-xs font-semibold tracking-[0.2em] text-[#080705] uppercase cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag · {formatPrice(product.priceInr * quantity, currency)}
            </button>
          </div>

          {/* Trust Micro-Row */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-sm border border-white/[0.07] bg-[#0e0c09] p-3.5">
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
            <div className="flex gap-6 border-b border-white/[0.08]">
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
    </div>
  );
}
