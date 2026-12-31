import { Check, Copy, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import type { CartItem, CurrencyCode, Product } from '../types';
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
  generateOrderRef,
} from '../utils/format';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  currency: CurrencyCode;
  promoApplied: boolean;
  onClose: () => void;
  onOrderConfirmed: () => void;
}

export function CheckoutModal({
  open,
  items,
  products,
  currency,
  promoApplied,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmittedRef(null);
    setCopied(false);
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

  const subtotalInr = useMemo(
    () =>
      items.reduce((sum, item) => {
        const prod = products.find((p) => p.id === item.productId);
        return sum + (prod ? prod.priceInr * item.quantity : 0);
      }, 0),
    [items, products],
  );

  const discountInr = promoApplied
    ? Math.round((subtotalInr * BRAND_CONFIG.promoCode.discountPercent) / 100)
    : 0;
  const afterDiscount = subtotalInr - discountInr;
  const shippingInr =
    items.length === 0 || afterDiscount >= BRAND_CONFIG.freeShippingThresholdInr
      ? 0
      : BRAND_CONFIG.standardShippingInr;
  const totalInr = afterDiscount + shippingInr;

  if (!open) return null;

  const orderMessage = submittedRef
    ? buildOrderMessage({
        orderRef: submittedRef,
        customerName: name,
        phone,
        city,
        address,
        note,
        items,
        products,
        currency,
        subtotalInr,
        discountInr,
        shippingInr,
        totalInr,
        promoApplied,
      })
    : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !city.trim() || !address.trim()) return;
    setSubmittedRef(generateOrderRef());
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Express Order Request"
    >
      <div className="absolute inset-0 bg-black/88 backdrop-blur-md" onClick={onClose} />

      <div className="animate-modal-in relative max-h-[92dvh] w-full max-w-xl overflow-x-hidden overflow-y-auto rounded-sm border border-[#d4af37]/30 bg-[#090807] p-5 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#d8d0c2] hover:border-[#d4af37]/50 hover:text-[#f1d48a] cursor-pointer"
          aria-label="Close checkout"
        >
          <X className="h-4 w-4" />
        </button>

        {!submittedRef ? (
          <>
            <p className="font-mono text-[10px] tracking-[0.28em] text-[#d4af37] uppercase">
              Direct Studio Dispatch
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-[0.08em] text-[#f4efe6] uppercase">
              Lock In Your Order
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#a9a192]">
              Confirm your delivery details below to generate a ready-to-send order
              summary for our studio desk on WhatsApp or Instagram DM.
            </p>

            {/* Compact Order Recap */}
            <div className="mt-5 rounded-sm border border-[#d4af37]/20 bg-[#0e0c09] p-4">
              <ul className="space-y-2 text-xs text-[#d6cec0]">
                {items.map((item) => {
                  const prod = products.find((p) => p.id === item.productId);
                  if (!prod) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex items-center justify-between gap-3"
                    >
                      <span>
                        {prod.shortName}{' '}
                        <span className="font-mono text-[10px] text-[#9b9282]">
                          ({item.size} × {item.quantity})
                        </span>
                      </span>
                      <span className="font-mono text-[#f1d48a]">
                        {formatPrice(prod.priceInr * item.quantity, currency)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-3 text-sm">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#a9a192] uppercase">
                  Total Payable
                </span>
                <span className="font-mono font-medium text-[#f1d48a]">
                  {formatPrice(totalInr, currency)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#b9b0a1] uppercase">
                    Full Name
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Verma"
                    className="w-full rounded-sm border border-[#d4af37]/25 bg-black/70 px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder:text-[#665f54] outline-none focus:border-[#d4af37]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#b9b0a1] uppercase">
                    Phone / WhatsApp
                  </span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-sm border border-[#d4af37]/25 bg-black/70 px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder:text-[#665f54] outline-none focus:border-[#d4af37]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#b9b0a1] uppercase">
                  City &amp; PIN Code
                </span>
                <input
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai, 400001"
                  className="w-full rounded-sm border border-[#d4af37]/25 bg-black/70 px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder:text-[#665f54] outline-none focus:border-[#d4af37]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#b9b0a1] uppercase">
                  Delivery Address
                </span>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat, street, landmark"
                  className="w-full rounded-sm border border-[#d4af37]/25 bg-black/70 px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder:text-[#665f54] outline-none focus:border-[#d4af37]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-[#b9b0a1] uppercase">
                  Order Note (Optional)
                </span>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Preferred delivery window or gift note"
                  className="w-full rounded-sm border border-[#d4af37]/25 bg-black/70 px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder:text-[#665f54] outline-none focus:border-[#d4af37]"
                />
              </label>

              <button
                type="submit"
                className="bg-gold-shimmer mt-2 flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-xs font-semibold tracking-[0.22em] text-[#080705] uppercase cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                Generate Order Request
              </button>
            </form>
          </>
        ) : (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37] bg-[#d4af37]/15 text-[#f1d48a]">
              <Check className="h-6 w-6" />
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.28em] text-[#d4af37] uppercase">
              Reference Ready
            </p>
            <h2 className="mt-1 font-display text-2xl tracking-[0.12em] text-[#f4efe6]">
              {submittedRef}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#a9a192]">
              Send your pre-filled order directly to our WhatsApp desk or copy it for
              Instagram DM to confirm availability and payment.
            </p>

            <pre className="mt-5 max-h-48 overflow-y-auto rounded-sm border border-[#d4af37]/20 bg-[#040404] p-4 text-left font-mono text-[11px] leading-relaxed break-words whitespace-pre-wrap text-[#dfd7c8]">
              {orderMessage}
            </pre>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(orderMessage)}
                target="_blank"
                rel="noreferrer"
                className="bg-gold-shimmer flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-[11px] font-semibold tracking-[0.2em] text-[#080705] uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#d4af37]/40 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#f1d48a] uppercase transition hover:bg-[#d4af37]/10 cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied Summary' : 'Copy Summary'}
              </button>
            </div>

            <button
              type="button"
              onClick={onOrderConfirmed}
              className="mt-5 font-mono text-[10px] tracking-[0.2em] text-[#8f8779] uppercase underline underline-offset-4 hover:text-[#f1d48a] cursor-pointer"
            >
              Clear Bag &amp; Return to Store
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
