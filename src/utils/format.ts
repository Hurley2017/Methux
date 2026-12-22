import { BRAND_CONFIG } from '../config/brand';
import type { CartItem, CurrencyCode, Product } from '../types';

export function convertPrice(amountInr: number, currency: CurrencyCode): number {
  if (currency === 'USD') {
    return Math.max(1, Math.round(amountInr / BRAND_CONFIG.usdExchangeRate));
  }
  return Math.round(amountInr);
}

export function formatPrice(amountInr: number, currency: CurrencyCode): string {
  const value = convertPrice(amountInr, currency);
  if (currency === 'USD') {
    return `$${value.toLocaleString('en-US')}`;
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

export function generateOrderRef(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix = chars[Math.floor(Math.random() * chars.length)] + chars[Math.floor(Math.random() * chars.length)];
  return `MTX-${rand}-${suffix}`;
}

export interface OrderSummaryInput {
  orderRef: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  note?: string;
  items: CartItem[];
  products: Product[];
  currency: CurrencyCode;
  subtotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  promoApplied: boolean;
}

export function buildOrderMessage(input: OrderSummaryInput): string {
  const lines = [
    `*METHUX DROP 01 — ORDER REQUEST*`,
    `Ref: ${input.orderRef}`,
    ``,
    `*Pieces:*`,
    ...input.items.map((item) => {
      const product = input.products.find((p) => p.id === item.productId);
      const name = product ? product.name : item.productId;
      const lineTotal = product ? product.priceInr * item.quantity : 0;
      return `• ${name} (Size ${item.size}) × ${item.quantity} — ${formatPrice(lineTotal, input.currency)}`;
    }),
    ``,
    `Subtotal: ${formatPrice(input.subtotalInr, input.currency)}`,
  ];

  if (input.promoApplied && input.discountInr > 0) {
    lines.push(`Promo (${BRAND_CONFIG.promoCode.code}): -${formatPrice(input.discountInr, input.currency)}`);
  }

  lines.push(
    `Shipping: ${input.shippingInr === 0 ? 'Complimentary' : formatPrice(input.shippingInr, input.currency)}`,
    `*Total: ${formatPrice(input.totalInr, input.currency)}*`,
    ``,
    `*Shipping Details:*`,
    `Name: ${input.customerName}`,
    `Phone: ${input.phone}`,
    `City: ${input.city}`,
    `Address: ${input.address}`,
  );

  if (input.note?.trim()) {
    lines.push(`Note: ${input.note.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
