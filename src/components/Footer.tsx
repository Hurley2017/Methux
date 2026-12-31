import { ArrowUpRight, Check, Instagram, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import type { CurrencyCode } from '../types';

interface FooterProps {
  currency: CurrencyCode;
  onToggleCurrency: () => void;
  onOpenSizeGuide: () => void;
  onJoinWaitlist: (email: string) => void;
  waitlistJoined: boolean;
}

export function Footer({
  currency,
  onToggleCurrency,
  onOpenSizeGuide,
  onJoinWaitlist,
  waitlistJoined,
}: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    onJoinWaitlist(cleaned);
    setEmail('');
  };

  return (
    <footer className="relative overflow-x-clip border-t border-[#d4af37]/20 bg-[#040403] pt-14 pb-10 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/[0.08] pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex max-w-full items-center gap-3">
              <img
                src={BRAND_CONFIG.logoFull}
                alt="METHUX Logo"
                width={719}
                height={734}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto shrink-0 object-contain sm:h-16"
              />
              <div className="min-w-0">
                <p className="font-display text-xl tracking-[0.2em] text-gold-gradient sm:text-2xl sm:tracking-[0.26em]">
                  {BRAND_CONFIG.name}
                </p>
                <p className="font-mono text-[9px] tracking-[0.18em] text-[#8f8779] uppercase sm:text-[10px] sm:tracking-[0.22em]">
                  {BRAND_CONFIG.tagline}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-xs leading-6 text-[#9b9282]">
              Heavyweight oversized graphic tees and cut-and-sew raglans—born offline,
              curated in obsidian and gold. Small-batch drops photographed in-house and
              dispatched directly from our studio.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/25 text-[#d8d0c2] transition hover:border-[#d4af37] hover:text-[#f1d48a]"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/25 text-[#d8d0c2] transition hover:border-[#d4af37] hover:text-[#f1d48a]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/25 text-[#d8d0c2] transition hover:border-[#d4af37] hover:text-[#f1d48a]"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.26em] text-[#d4af37] uppercase">
              Archive
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#b2aa9c]">
              <li>
                <a href="#shop" className="transition hover:text-[#f1d48a]">
                  Shop Drop 01
                </a>
              </li>
              <li>
                <a href="#reels" className="transition hover:text-[#f1d48a]">
                  Motion Reels
                </a>
              </li>
              <li>
                <a href="#craft" className="transition hover:text-[#f1d48a]">
                  Craft &amp; Print Study
                </a>
              </li>
              <li>
                <a href="#lookbook" className="transition hover:text-[#f1d48a]">
                  Lookbook Gallery
                </a>
              </li>
              <li>
                <a href="#story" className="transition hover:text-[#f1d48a]">
                  The House of Methux
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="transition hover:text-[#f1d48a] cursor-pointer"
                >
                  Size Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[10px] tracking-[0.26em] text-[#d4af37] uppercase">
              Drop Alerts
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#9f9687]">
              Receive early invitations before Drop 02 restocks and new limited silhouettes
              hit the online rack.
            </p>

            {waitlistJoined ? (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-2.5 text-[11px] tracking-[0.14em] text-[#f1d48a] uppercase">
                <Check className="h-3.5 w-3.5" />
                Subscribed to Drop Alerts
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  aria-label="Email for drop alerts"
                  className="w-full min-w-0 rounded-full border border-[#d4af37]/25 bg-black/70 px-4 py-2.5 text-xs text-[#f4efe6] placeholder:text-[#70695d] outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#d4af37] px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#080705] uppercase transition hover:bg-[#f1d48a] cursor-pointer"
                >
                  Join
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}

            <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-[#9a9182] uppercase">
              {BRAND_CONFIG.locationLabel}
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-[11px] text-[#7f7769] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#9b8a5c] uppercase">
              Code: {BRAND_CONFIG.promoCode.code} ({BRAND_CONFIG.promoCode.discountPercent}% off)
            </span>
            <button
              type="button"
              onClick={onToggleCurrency}
              className="rounded-full border border-[#d4af37]/25 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#e6d19a] uppercase transition hover:border-[#d4af37] cursor-pointer"
            >
              {currency === 'INR' ? 'INR ₹' : 'USD $'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
