import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/format';
import { toMobileSrc } from '../utils/images';

interface MotionReelsSectionProps {
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

interface ReelCardProps {
  product: Product;
  currency: CurrencyCode;
  isUnmuted: boolean;
  onToggleMute: () => void;
  onSelectProduct: (product: Product) => void;
}

function ReelCard({
  product,
  currency,
  isUnmuted,
  onToggleMute,
  onSelectProduct,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const video = product.video;

  // Auto-play silently when visible in viewport (respecting reduced-motion)
  useEffect(() => {
    const el = videoRef.current;
    const wrapper = containerRef.current;
    if (!el || !wrapper || !video) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          } else {
            el.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [video]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isUnmuted;
    }
  }, [isUnmuted]);

  if (!video) return null;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress((el.currentTime / el.duration) * 100);
  };

  return (
    <article ref={containerRef} className="group mx-auto flex w-full max-w-[380px] min-w-0 flex-col sm:max-w-none">
      <div className="relative overflow-hidden rounded-sm border border-[#d4af37]/20 bg-[#020202] transition duration-500 hover:border-[#d4af37]/55 hover:shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
        {/* Corner gold brackets */}
        <div className="pointer-events-none absolute top-2 left-2 z-20 h-5 w-5 border-t border-l border-[#d4af37]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute right-2 bottom-2 z-20 h-5 w-5 border-r border-b border-[#d4af37]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={video.src}
            poster={toMobileSrc(video.poster)}
            muted={!isUnmuted}
            loop
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover object-top"
            aria-label={`${product.name} studio reel`}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

          {/* Top Bar */}
          <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#f1d48a] uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
              Reel {product.indexLabel} · {video.durationLabel}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              aria-label={isUnmuted ? `Mute ${product.shortName} reel` : `Unmute ${product.shortName} reel`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#f4efe6] backdrop-blur-md transition hover:border-[#d4af37]/70 hover:text-[#f1d48a] cursor-pointer"
            >
              {isUnmuted ? <Volume2 className="h-3.5 w-3.5 text-[#f1d48a]" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Center play button when paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Play ${product.shortName} reel`}
              className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/60 bg-black/70 text-[#f1d48a] backdrop-blur-md transition hover:scale-105 hover:bg-[#d4af37] hover:text-[#080705] cursor-pointer"
            >
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </button>
          )}

          {/* Bottom Caption & Controls */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 p-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[9px] tracking-[0.22em] text-[#d4af37] uppercase">
                  {product.categoryLabel}
                </p>
                <h3 className="mt-1 font-display text-lg tracking-[0.04em] text-[#f4efe6]">
                  {product.shortName}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[#bdb5a6]">
                  {video.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={isPlaying ? `Pause ${product.shortName} reel` : `Play ${product.shortName} reel`}
                className="pointer-events-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#e8e1d5] backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#f1d48a] cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Gold Progress Hairline */}
          <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#b88a28] via-[#f1d48a] to-[#d4af37] transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-3.5 flex items-center justify-between px-0.5">
        <span className="font-mono text-sm font-medium text-[#f1d48a]">
          {formatPrice(product.priceInr, currency)}
        </span>
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#e6d19a] uppercase transition hover:text-[#f6e3ad] cursor-pointer"
        >
          Inspect Piece
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

export function MotionReelsSection({
  products,
  currency,
  onSelectProduct,
}: MotionReelsSectionProps) {
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const reelProducts = products.filter((p) => p.video);

  if (reelProducts.length === 0) return null;

  return (
    <section
      id="reels"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#d4af37]/15 bg-[#030302] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-full max-w-[720px] -translate-x-1/2 rounded-full bg-[#d4af37]/[0.06] blur-[110px] sm:h-[420px] sm:blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-[#d4af37]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
              Studio Motion · 03 Reels
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#f4efe6] uppercase sm:text-5xl">
              Seen in{' '}
              <span className="font-editorial italic tracking-normal text-gold-gradient lowercase">
                motion
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9f9687] sm:text-right">
            Every Drop 01 silhouette captured live in-studio—front drape, macro stitchwork,
            and reverse print revealed on pure obsidian. Tap audio anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {reelProducts.map((product) => (
            <ReelCard
              key={product.id}
              product={product}
              currency={currency}
              isUnmuted={unmutedId === product.id}
              onToggleMute={() =>
                setUnmutedId((prev) => (prev === product.id ? null : product.id))
              }
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
