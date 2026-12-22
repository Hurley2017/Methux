import type { FaqItem, LookbookEntry, Product } from '../types';

/**
 * Editable Drop 01 catalog.
 * Prices, GSM/fabric specs, and available sizes are set as launch-ready defaults
 * matching the photographed garments—adjust directly here as inventory updates.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'sf24-no-limits',
    sku: 'MTX-D1-001',
    slug: 'sf24-no-limits-oversized-tee',
    indexLabel: '01',
    name: 'SF-24 "No Limits" Oversized Tee',
    shortName: 'SF-24 No Limits',
    tagline: 'Puff-printed crimson front. Full-bleed grand prix back artwork.',
    category: 'motorsport',
    categoryLabel: 'Motorsport Graphic',
    colorway: 'Carbon Charcoal / Crimson',
    swatchHex: '#1f1e1d',
    swatchAccentHex: '#d94c38',
    badge: 'DROP 01',
    editionLabel: 'Limited First Run',
    priceInr: 1699,
    compareAtInr: 2199,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Boxy drop-shoulder oversized silhouette',
    fabricNote: 'Heavyweight combed cotton jersey',
    printTechnique: 'Raised puff-print front · High-density screen back',
    gsmNote: '240–260 GSM (Heavyweight Feel)',
    description:
      'Cut in a washed carbon-charcoal block with wide ribbed collar and structured drop shoulders. The chest carries raised crimson lettering above italic script, opening up on the reverse to a dramatic nose-on #16 grand prix racer framed over a checkered finish flag.',
    highlights: [
      'Dimensional raised puff-print chest wordmark & cursive motto',
      'Full-bleed SF-24 / 1950 checkered-flag back illustration',
      'Thick 1-inch ribbed crew collar that holds its shape',
      'Washed carbon matte finish photographed directly from stock',
    ],
    careInstructions: [
      'Machine wash cold, turned inside out',
      'Do not iron directly over raised puff or back print',
      'Wash with dark colors only; line dry in shade',
      'Do not bleach or tumble dry high',
    ],
    images: [
      {
        src: '/images/ferrari-sf24-front.webp',
        alt: 'SF-24 No Limits Oversized Tee front view showing raised red chest lettering on carbon charcoal cotton',
        angle: 'Front',
        lookNumber: '01',
      },
      {
        src: '/images/ferrari-sf24-back.webp',
        alt: 'SF-24 No Limits Oversized Tee back view displaying full-bleed red grand prix car artwork over checkered flag',
        angle: 'Back Graphic',
        lookNumber: '02',
      },
    ],
    video: {
      src: '/videos/sf24-reel.mp4',
      poster: '/images/ferrari-sf24-front.webp',
      durationLabel: '0:05',
      caption: '360° Studio Reel · Puff-print front to red-lit SF-24 back plate',
    },
    spotlight: {
      eyebrow: '01 · Reverse Anatomy',
      heading: 'Built to Turn Heads Walking Away',
      body: 'A towering arched wordmark crowns the high-contrast #16 chassis print and checkered grid—layered onto heavy charcoal jersey so the pigment settles with an authentic vintage paddock patina.',
      imageIndex: 1,
      caption: 'MTX-D1-001 · High-density back plate over washed carbon jersey',
    },
  },
  {
    id: 'raceweek-acid-wash',
    sku: 'MTX-D1-002',
    slug: 'raceweek-acid-wash-tee',
    indexLabel: '02',
    name: 'Raceweek Acid-Wash Tee',
    shortName: 'Raceweek Acid-Wash',
    tagline: 'Hand-marbled espresso acid wash with heritage racing team back print.',
    category: 'motorsport',
    categoryLabel: 'Motorsport Heritage',
    colorway: 'Espresso Rust Acid Wash',
    swatchHex: '#4e3928',
    swatchAccentHex: '#d8cfc4',
    badge: 'ACID WASH',
    editionLabel: 'One-of-One Wash Grain',
    priceInr: 1799,
    compareAtInr: 2299,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Relaxed wide-body oversized drape',
    fabricNote: 'Mineral-dyed acid-wash heavy cotton',
    printTechnique: 'Crisp chest emblem · Vintage poster back print',
    gsmNote: '240–260 GSM (Heavyweight Feel)',
    description:
      'Every piece carries a distinct espresso-and-obsidian mineral wash texture, accented by a stark white chest emblem and a vertical center-back seam. Flip it around for a framed heritage motorsport poster celebrating golden-era race weekends and iconic yellow-helmet nostalgia.',
    highlights: [
      'Unique marbled brown-black acid wash—no two garments identical',
      'Exposed vertical center-back spine seam construction',
      'Bold framed vintage helmet illustration & RACEWEEK headline',
      'Distressed tonal ribbed neckline matching the garment wash',
    ],
    careInstructions: [
      'Cold gentle wash separately for the first two washes',
      'Turn inside out to preserve poster print clarity',
      'Shade dry flat or on a wide hanger',
      'Avoid chlorine bleach or harsh stain removers',
    ],
    images: [
      {
        src: '/images/raceweek-acid-front.webp',
        alt: 'Raceweek Acid-Wash Tee front view in marbled dark brown acid wash with crisp white chest emblem',
        angle: 'Front',
        lookNumber: '03',
      },
      {
        src: '/images/raceweek-acid-back.webp',
        alt: 'Raceweek Acid-Wash Tee back view showing vertical center seam and framed yellow-helmet racing graphic',
        angle: 'Back Graphic',
        lookNumber: '04',
      },
    ],
    video: {
      src: '/videos/raceweek-reel.mp4',
      poster: '/images/raceweek-acid-front.webp',
      durationLabel: '0:05',
      caption: '360° Studio Reel · Espresso mineral wash & heritage spine-seam back',
    },
    spotlight: {
      eyebrow: '02 · Garment Dye Finish',
      heading: 'Every Wash Tells a Different Story',
      body: 'Mineral-washed dark espresso meets golden rust highs across a structured vertical spine seam. Up close, the framed back artwork carries crisp white block typography against textured, broken-in cotton.',
      imageIndex: 1,
      caption: 'MTX-D1-002 · Center-seam back construction with framed heritage graphic',
    },
  },
  {
    id: 'allstar-contrast-raglan',
    sku: 'MTX-D1-003',
    slug: 'allstar-contrast-stitch-raglan-tee',
    indexLabel: '03',
    name: 'All Star Contrast-Stitch Raglan Tee',
    shortName: 'All Star Raglan',
    tagline: 'Cut-and-sew curved ivory panels with crimson overlock stitchwork.',
    category: 'cut-and-sew',
    categoryLabel: 'Cut & Sew Raglan',
    colorway: 'Jet Black / Ivory / Crimson',
    swatchHex: '#101010',
    swatchAccentHex: '#ece9e1',
    badge: 'CUT & SEW',
    editionLabel: 'Architectural Panel Cut',
    priceInr: 1599,
    compareAtInr: 1999,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Athletic oversized raglan shoulder cut',
    fabricNote: 'Multi-panel heavyweight cotton knit',
    printTechnique: 'Woven stitched chest patch · Contrast flatlock seams',
    gsmNote: '240–260 GSM (Structured Knit)',
    description:
      'Engineered from multi-panel black and off-white cotton knit joined by bright crimson overlock stitching tracing the torso and shoulder contour. Anchored at the chest by a stitched circular All Star crest, finished with a clean ivory ribbed collar and sculpted underarm gussets.',
    highlights: [
      'Sculpted ivory side & shoulder gussets wrapped front to back',
      'Signature crimson contrast overlock seam detailing',
      'Circular stitched All Star woven crest applique at center chest',
      'Clean jet-black back highlighting curved raglan paneling',
    ],
    careInstructions: [
      'Wash cold with like dark and light-trimmed garments',
      'Use mild detergent; avoid soaking to protect contrast stitch vibrancy',
      'Reshape collar while damp and dry flat in shade',
      'Steam lightly or iron inside out on low heat',
    ],
    images: [
      {
        src: '/images/allstar-raglan-angle.webp',
        alt: 'All Star Contrast-Stitch Raglan Tee three-quarter view highlighting ivory side panel and red overlock stitching',
        angle: '3/4 View',
        lookNumber: '05',
      },
      {
        src: '/images/allstar-raglan-front.webp',
        alt: 'All Star Contrast-Stitch Raglan Tee straight front silhouette showing woven center crest',
        angle: 'Front',
        lookNumber: '06',
      },
      {
        src: '/images/allstar-raglan-closeup.webp',
        alt: 'All Star Contrast-Stitch Raglan Tee close-up of white ribbed collar and crimson overlock seams',
        angle: 'Collar Detail',
        lookNumber: '07',
      },
      {
        src: '/images/allstar-raglan-macro.webp',
        alt: 'All Star Contrast-Stitch Raglan Tee macro studio shot of the circular stitched chest crest and heavy knit grain',
        angle: 'Macro Crest',
        lookNumber: '08',
      },
      {
        src: '/images/allstar-raglan-back.webp',
        alt: 'All Star Contrast-Stitch Raglan Tee back view showing jet-black knit and white underarm panels',
        angle: 'Back View',
        lookNumber: '09',
      },
    ],
    video: {
      src: '/videos/allstar-reel.mp4',
      poster: '/images/allstar-raglan-angle.webp',
      durationLabel: '0:05',
      caption: '360° Studio Reel · Raglan seam close-up & contrast panel turnaround',
    },
    spotlight: {
      eyebrow: '03 · Macro Stitchwork',
      heading: 'Precision You Feel Up Close',
      body: 'No flat blanks here. Every raglan seam is traced in tight crimson overlock stitching uniting deep jet-black knit against raw ivory gussets, crowned with a dense circular stitched crest.',
      imageIndex: 3,
      caption: 'MTX-D1-003 · Macro view of woven circular crest & textured jersey weave',
    },
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = PRODUCTS.flatMap((product) =>
  product.images.map((img, idx) => ({
    id: `${product.id}-${idx}`,
    lookNumber: img.lookNumber ?? String(idx + 1).padStart(2, '0'),
    src: img.src,
    alt: img.alt,
    productId: product.id,
    productName: product.name,
    angle: img.angle,
    featured: idx === 1 && product.id !== 'allstar-contrast-raglan',
  })),
);

export const SIZE_CHART = [
  { size: 'S', chestIn: '42"', lengthIn: '27.5"', shoulderIn: '20.5"', chestCm: '107 cm', lengthCm: '70 cm', shoulderCm: '52 cm' },
  { size: 'M', chestIn: '44"', lengthIn: '28.5"', shoulderIn: '21.5"', chestCm: '112 cm', lengthCm: '72 cm', shoulderCm: '55 cm' },
  { size: 'L', chestIn: '46"', lengthIn: '29.5"', shoulderIn: '22.5"', chestCm: '117 cm', lengthCm: '75 cm', shoulderCm: '57 cm' },
  { size: 'XL', chestIn: '48"', lengthIn: '30.5"', shoulderIn: '23.5"', chestCm: '122 cm', lengthCm: '77 cm', shoulderCm: '60 cm' },
  { size: 'XXL', chestIn: '50"', lengthIn: '31.5"', shoulderIn: '24.5"', chestCm: '127 cm', lengthCm: '80 cm', shoulderCm: '62 cm' },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do Methux tees fit?',
    answer:
      'All Drop 01 silhouettes are cut for an intentional oversized, drop-shoulder drape. Stick to your regular size for the lookbook fit shown on our studio model, or size down one step for a slightly cleaner, relaxed profile.',
  },
  {
    question: 'Are these exact photos of the garments?',
    answer:
      'Yes. Every look in the gallery and product drawer is shot in-studio directly on the actual Methux Drop 01 stock—zero stock mockups. Note that the Raceweek Acid-Wash piece has unique mineral marbling, so wash patterns vary subtly from shirt to shirt.',
  },
  {
    question: 'How should I care for puff prints, acid wash, and contrast stitching?',
    answer:
      'Turn garments inside out and machine wash cold on a gentle cycle with mild detergent. Never iron directly over puff lettering or high-density back graphics, and always line dry in shade to keep blacks deep and pigments crisp.',
  },
  {
    question: 'How do online orders and shipping work right now?',
    answer:
      'We are transitioning directly from offline drops to online ordering. Add your pieces to the bag and place an order request via WhatsApp or copy your order summary for Instagram DM—orders ship across India with complimentary delivery above ₹1,999. Our team confirms availability, dispatch timeline, and payment directly upon receiving your request.',
  },
  {
    question: 'What is your exchange and return policy?',
    answer:
      'Unused, unwashed pieces with tags intact are eligible for size exchanges within 7 days of delivery (subject to remaining batch stock). Since each drop runs in small quantities, double-check the Size Guide before locking in your piece.',
  },
  {
    question: 'Will more Methux designs be added online?',
    answer:
      'Yes—Drop 01 opens the online archive with three flagship pieces. Join the Drop 02 waitlist in the collection section or footer to get early access as new offline inventory and fresh capsules go live.',
  },
];
