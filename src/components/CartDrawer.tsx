import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import type { CartItem, CurrencyCode, GarmentSize, Product } from '../types';
import { formatPrice } from '../utils/format';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  currency: CurrencyCode;
  promoApplied: boolean;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
  onClose: () => void;
  onUpdateQty: (productId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (productId: string, size: GarmentSize) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  products,
  currency,
  promoApplied,
  onApplyPromo,
  onRemovePromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotalInr = items.reduce((sum, item) => {
    const prod = products.find((p) => p.id === item.productId);
    return sum + (prod ? prod.priceInr * item.quantity : 0);
  }, 0);

  const discountInr = promoApplied
    ? Math.round((subtotalInr * BRAND_CONFIG.promoCode.discountPercent) / 100)
    : 0;
  const afterDiscountInr = subtotalInr - discountInr;
  const shippingInr =
    items.length === 0 || afterDiscountInr >= BRAND_CONFIG.freeShippingThresholdInr
      ? 0
      : BRAND_CONFIG.standardShippingInr;
  const totalInr = afterDiscountInr + shippingInr;
  const remainingForFreeShipping = Math.max(
    0,
    BRAND_CONFIG.freeShippingThresholdInr - afterDiscountInr,
  );
  const progressPct = Math.min(
    100,
    Math.round((afterDiscountInr / BRAND_CONFIG.freeShippingThresholdInr) * 100),
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput.trim());
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError(`Try code ${BRAND_CONFIG.promoCode.code} for ${BRAND_CONFIG.promoCode.discountPercent}% off`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <aside className="animate-drawer-right relative flex h-[100dvh] w-full max-w-md flex-col overflow-x-hidden border-l border-[#d4af37]/25 bg-[#080706] shadow-[-20px_0_60px_rgba(0,0,0,0.85)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-4.5 w-4.5 text-[#d4af37]" />
            <h2 className="font-display text-lg tracking-[0.16em] text-[#f4efe6] uppercase">
              Your Bag
            </h2>
            <span className="rounded-full border border-[#d4af37]/30 px-2 py-0.5 font-mono text-[10px] text-[#f1d48a]">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#d8d0c2] hover:border-[#d4af37]/50 hover:text-[#f1d48a] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="border-b border-white/[0.06] bg-[#0c0a07] px-6 py-3.5">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#d4c28f] uppercase">
              {remainingForFreeShipping === 0
                ? '✦ Complimentary Shipping Unlocked'
                : `Add ${formatPrice(remainingForFreeShipping, currency)} for Free Shipping`}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full bg-gradient-to-r from-[#b88a28] to-[#f6e3ad] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/25 bg-[#d4af37]/[0.06]">
                <ShoppingBag className="h-6 w-6 text-[#d4af37]/70" />
              </div>
              <p className="mt-5 font-display text-lg tracking-[0.1em] text-[#f4efe6] uppercase">
                Bag is Empty
              </p>
              <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-[#8f8779]">
                Explore Drop 01 pieces and add your size to lock in an order request.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full border border-[#d4af37]/40 px-6 py-3 font-mono text-[10px] tracking-[0.22em] text-[#f1d48a] uppercase transition hover:bg-[#d4af37]/10 cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => {
                const prod = products.find((p) => p.id === item.productId);
                if (!prod) return null;
                return (
                  <li
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-4 border-b border-white/[0.06] pb-5"
                  >
                    <img
                      src={prod.images[0].src}
                      alt={prod.name}
                      className="h-24 w-18 shrink-0 rounded-sm border border-[#d4af37]/15 object-cover object-top bg-black"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-sm tracking-[0.04em] text-[#f4efe6]">
                            {prod.shortName}
                          </h3>
                          <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-[#9b9282] uppercase">
                            Size {item.size} · {prod.colorway}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.size)}
                          aria-label={`Remove ${prod.name}`}
                          className="text-[#70695d] transition hover:text-[#e07a5f] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#d4af37]/20 bg-[#12100d]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.size, -1)}
                            className="flex h-7 w-7 items-center justify-center text-[#d8d0c2] hover:text-[#f1d48a] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs text-[#f4efe6]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.size, 1)}
                            className="flex h-7 w-7 items-center justify-center text-[#d8d0c2] hover:text-[#f1d48a] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm text-[#f1d48a]">
                          {formatPrice(prod.priceInr * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-[#d4af37]/20 bg-[#0b0a08] px-6 py-5">
            {/* Promo Code */}
            {promoApplied ? (
              <div className="mb-4 flex items-center justify-between rounded-sm border border-[#d4af37]/35 bg-[#d4af37]/10 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-[#f1d48a]">
                  <Tag className="h-3.5 w-3.5" />
                  <span className="font-mono tracking-[0.12em]">
                    {BRAND_CONFIG.promoCode.code} (-{BRAND_CONFIG.promoCode.discountPercent}%)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onRemovePromo}
                  className="font-mono text-[10px] text-[#c7bfb0] uppercase underline hover:text-[#f4efe6] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError('');
                    }}
                    placeholder={`Promo code (${BRAND_CONFIG.promoCode.code})`}
                    aria-label="Promo code"
                    className="min-w-0 flex-1 rounded-full border border-[#d4af37]/20 bg-black/70 px-4 py-2 font-mono text-[11px] text-[#f4efe6] uppercase placeholder:normal-case placeholder:text-[#70695d] outline-none focus:border-[#d4af37]"
                  />
                  <button
                    type="submit"
                    className="rounded-full border border-[#d4af37]/40 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#f1d48a] uppercase transition hover:bg-[#d4af37]/15 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="mt-1.5 pl-3 text-[11px] text-[#d4af37]">{promoError}</p>}
              </form>
            )}

            <dl className="space-y-2 text-xs">
              <div className="flex justify-between text-[#a9a192]">
                <dt>Subtotal</dt>
                <dd className="font-mono">{formatPrice(subtotalInr, currency)}</dd>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#d4af37]">
                  <dt>Discount ({BRAND_CONFIG.promoCode.code})</dt>
                  <dd className="font-mono">-{formatPrice(discountInr, currency)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[#a9a192]">
                <dt>Shipping</dt>
                <dd className="font-mono">
                  {shippingInr === 0 ? 'Complimentary' : formatPrice(shippingInr, currency)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base text-[#f4efe6]">
                <dt className="font-display tracking-[0.1em] uppercase">Total</dt>
                <dd className="font-mono font-medium text-[#f1d48a]">
                  {formatPrice(totalInr, currency)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onCheckout}
              className="bg-gold-shimmer mt-5 flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-xs font-semibold tracking-[0.22em] text-[#080705] uppercase cursor-pointer"
            >
              Proceed to Order
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
