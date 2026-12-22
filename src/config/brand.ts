/**
 * Central brand configuration for METHUX.
 * Update logo paths, social handles, WhatsApp order number, shipping rules,
 * or promo codes here and the entire storefront updates automatically.
 */
export const BRAND_CONFIG = {
  name: 'METHUX',
  tagline: 'Mythos Meets the Asphalt',
  subtitle: 'Inaugural Online Archive · Drop 01',

  // Swap these paths if you drop an updated logo file into /public/images/
  logoFull: '/images/methux-logo.webp',
  logoFullFallback: '/images/methux-logo.png',
  logoEmblem: '/images/methux-emblem-sm.webp',

  // Store contact placeholders — replace with your brand's live details before launch
  whatsappNumber: '919000000000', // international format without "+"
  instagramHandle: '@methux.archive',
  instagramUrl: 'https://instagram.com/',
  contactEmail: 'orders@methux.store',
  locationLabel: 'India · Shipping Worldwide',

  // Commerce rules (INR base; USD converted via fixed rate below)
  freeShippingThresholdInr: 1999,
  standardShippingInr: 149,
  usdExchangeRate: 84, // 1 USD ≈ 84 INR (adjust anytime)

  // Launch promo code for Drop 01 preview
  promoCode: {
    code: 'METHUX10',
    discountPercent: 10,
    label: '10% Launch Archive Discount',
  },

  announcementItems: [
    'DROP 01 · INAUGURAL ONLINE ARCHIVE',
    'COMPLIMENTARY SHIPPING IN INDIA ABOVE ₹1,999',
    'SMALL-BATCH HEAVYWEIGHT OVERSIZED CUTS',
    'USE CODE METHUX10 FOR 10% OFF LAUNCH ORDER',
    'OFFLINE ROOTS · NOW SHIPPING DIRECT',
  ],
} as const;
