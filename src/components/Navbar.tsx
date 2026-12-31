import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import type { CurrencyCode } from '../types';

interface NavbarProps {
  cartCount: number;
  currency: CurrencyCode;
  onToggleCurrency: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenSizeGuide: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Reels', href: '#reels' },
  { label: 'Craft', href: '#craft' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Story', href: '#story' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({
  cartCount,
  currency,
  onToggleCurrency,
  onOpenSearch,
  onOpenCart,
  onOpenSizeGuide,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full overflow-x-clip transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#d4af37]/25 bg-[#060606]/88 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.65)]'
            : 'border-b border-white/[0.06] bg-[#060606]/65 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-18 sm:gap-4 sm:px-6 lg:px-8 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-10">
          {/* Left: Mobile menu + Desktop Nav */}
          <div className="flex min-w-0 items-center gap-4 xl:gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/20 text-[#f4efe6] transition hover:border-[#d4af37]/60 hover:text-[#f1d48a] sm:h-10 sm:w-10 lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary navigation">
              {NAV_LINKS.slice(0, 3).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.2em] text-[#cfc7b8] uppercase transition-colors hover:text-[#f1d48a] xl:tracking-[0.22em]"
                >
                  {item.label}
                  <span className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#d4af37] to-[#f1d48a] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <a
            href="#top"
            className="group flex min-w-0 shrink-0 items-center justify-center gap-1.5 focus-visible:outline-none sm:gap-2.5"
            aria-label="METHUX Home"
          >
            <img
              src={BRAND_CONFIG.logoEmblem}
              alt=""
              width={140}
              height={129}
              className="h-7 w-auto shrink-0 object-contain opacity-95 drop-shadow-[0_0_12px_rgba(212,175,55,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-8 xl:h-9"
            />
            <span className="whitespace-nowrap font-display text-base font-medium tracking-[0.18em] text-gold-gradient sm:text-xl sm:tracking-[0.24em] xl:text-2xl xl:tracking-[0.28em]">
              {BRAND_CONFIG.name}
            </span>
          </a>

          {/* Right: Secondary Nav + Utility Controls */}
          <div className="flex min-w-0 shrink-0 items-center justify-end gap-1.5 sm:gap-3 xl:gap-4">
            <nav className="hidden items-center gap-5 lg:mr-1 lg:flex xl:mr-3 xl:gap-7" aria-label="Secondary navigation">
              {NAV_LINKS.slice(3).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.2em] text-[#cfc7b8] uppercase transition-colors hover:text-[#f1d48a] xl:tracking-[0.22em]"
                >
                  {item.label}
                  <span className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#d4af37] to-[#f1d48a] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onToggleCurrency}
              className="hidden h-9 shrink-0 items-center whitespace-nowrap rounded-full border border-[#d4af37]/25 px-3 font-mono text-[10px] tracking-[0.16em] text-[#e6d19a] uppercase transition hover:border-[#d4af37]/70 hover:bg-[#d4af37]/10 sm:inline-flex cursor-pointer"
              title="Switch currency"
              aria-label={`Switch currency (currently ${currency})`}
            >
              {currency === 'INR' ? 'INR ₹' : 'USD $'}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#e5ddd0] transition hover:bg-white/[0.06] hover:text-[#f1d48a] sm:h-10 sm:w-10 cursor-pointer"
              aria-label="Search pieces"
              title="Search ( / )"
            >
              <Search className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/[0.07] px-2.5 text-[#f4efe6] transition hover:border-[#d4af37] hover:bg-[#d4af37]/15 sm:h-10 sm:gap-2 sm:px-3.5 cursor-pointer"
              aria-label={`Shopping bag, ${cartCount} items`}
            >
              <ShoppingBag className="h-4 w-4 text-[#f1d48a]" strokeWidth={1.7} />
              <span className="font-mono text-[11px] font-medium text-[#f1d48a]">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="animate-drawer-left relative flex h-full w-[82%] max-w-xs flex-col border-r border-[#d4af37]/25 bg-[#080808] px-6 py-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-2.5">
                <img
                  src={BRAND_CONFIG.logoEmblem}
                  alt=""
                  width={140}
                  height={129}
                  className="h-8 w-auto object-contain"
                />
                <span className="font-display text-lg tracking-[0.26em] text-gold-gradient">
                  {BRAND_CONFIG.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#d8d0c2] hover:border-[#d4af37]/50 hover:text-[#f1d48a] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-lg tracking-[0.18em] text-[#f4efe6] uppercase transition hover:text-[#f1d48a]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[#d4af37]/70">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSizeGuide();
                }}
                className="flex items-center justify-between border-b border-white/[0.06] py-4 text-left font-display text-lg tracking-[0.18em] text-[#d8d0c2] uppercase transition hover:text-[#f1d48a] cursor-pointer"
              >
                <span>Size Guide</span>
                <span className="font-mono text-[10px] text-[#d4af37]/70">07</span>
              </button>
            </nav>

            <div className="mt-auto space-y-4 border-t border-white/[0.08] pt-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] tracking-[0.2em] text-[#9b9384] uppercase">Currency</span>
                <button
                  type="button"
                  onClick={onToggleCurrency}
                  className="rounded-full border border-[#d4af37]/35 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#f1d48a] uppercase cursor-pointer"
                >
                  {currency === 'INR' ? 'INR ₹' : 'USD $'}
                </button>
              </div>
              <p className="font-mono text-[9px] tracking-[0.12em] text-[#70695d] uppercase sm:text-[10px] sm:tracking-[0.18em]">
                {BRAND_CONFIG.subtitle}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
