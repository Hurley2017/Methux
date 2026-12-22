export type CurrencyCode = 'INR' | 'USD';

export type ProductCategory = 'all' | 'motorsport' | 'cut-and-sew';

export type GarmentSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductImage {
  src: string;
  alt: string;
  angle: string;
  lookNumber?: string;
}

export interface ProductVideo {
  src: string;
  poster: string;
  durationLabel: string;
  caption: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  indexLabel: string;
  name: string;
  shortName: string;
  tagline: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  colorway: string;
  swatchHex: string;
  swatchAccentHex?: string;
  badge: string;
  editionLabel: string;
  priceInr: number;
  compareAtInr?: number;
  sizes: GarmentSize[];
  fitNote: string;
  fabricNote: string;
  printTechnique: string;
  gsmNote: string;
  description: string;
  highlights: string[];
  careInstructions: string[];
  images: ProductImage[];
  video?: ProductVideo;
  spotlight?: {
    eyebrow: string;
    heading: string;
    body: string;
    imageIndex: number;
    caption: string;
  };
}

export interface CartItem {
  productId: string;
  size: GarmentSize;
  quantity: number;
}

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  src: string;
  alt: string;
  productId: string;
  productName: string;
  angle: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}
