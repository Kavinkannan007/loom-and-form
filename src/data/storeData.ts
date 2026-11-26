export type Category =
  | 'Tops & Shirts'
  | 'Outerwear'
  | 'Trousers'
  | 'Essentials';

export type ProductTag = 'New Arrival' | 'Bestseller' | 'Organic Cotton';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type StockStatus = 'In Stock' | 'Low Stock';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface SizeGuideRow {
  size: SizeOption;
  chest: string;
  waist: string;
  length: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  tag: ProductTag;
  stockStatus: StockStatus;
  fabric: string;
  description: string;
  fitNotes: string;
  careInstructions: string[];
  sizes: SizeOption[];
  colors: ColorVariant[];
  image: string;
  sizeGuide: SizeGuideRow[];
}

export interface LookbookEntry {
  id: string;
  title: string;
  season: string;
  image: string;
  pieces: string;
  productId: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  fitNote: string;
  quote: string;
  purchasedItem: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface StoreInfo {
  brandName: string;
  tagline: string;
  demoBannerText: string;
  portfolioUrl: string;
  freeShippingThreshold: number;
  promoCodes: Record<string, { discountRate: number; label: string }>;
  showroom: {
    name: string;
    address: string;
    hours: string;
    email: string;
    phone: string;
  };
  shippingSummary: string;
  returnsSummary: string;
  socialLinks: {
    label: string;
    href: string;
  }[];
}

const STANDARD_TOPS_GUIDE: SizeGuideRow[] = [
  { size: 'XS', chest: '34–36"', waist: '27–29"', length: '26.5"' },
  { size: 'S', chest: '36–38"', waist: '29–31"', length: '27.5"' },
  { size: 'M', chest: '38–40"', waist: '31–33"', length: '28.5"' },
  { size: 'L', chest: '41–43"', waist: '34–36"', length: '29.5"' },
  { size: 'XL', chest: '44–46"', waist: '37–39"', length: '30.5"' },
];

const STANDARD_TROUSERS_GUIDE: SizeGuideRow[] = [
  { size: 'XS', chest: '24–25" hip', waist: '26–27"', length: '29.5" inseam' },
  { size: 'S', chest: '35–37" hip', waist: '28–29"', length: '30.0" inseam' },
  { size: 'M', chest: '38–40" hip', waist: '30–31"', length: '30.5" inseam' },
  { size: 'L', chest: '41–43" hip', waist: '32–34"', length: '31.0" inseam' },
  { size: 'XL', chest: '44–46" hip', waist: '35–37"', length: '31.5" inseam' },
];

export const STORE_INFO: StoreInfo = {
  brandName: 'Loom & Form',
  tagline: 'Timeless silhouettes, tailored for everyday wear.',
  demoBannerText: 'Crafted in Coimbatore, Tamil Nadu',
  portfolioUrl: '#top',
  freeShippingThreshold: 4999,
  promoCodes: {
    WELCOME10: { discountRate: 0.1, label: '10% Welcome Offer' },
    LOOM15: { discountRate: 0.15, label: '15% Studio Preview' },
  },
  showroom: {
    name: 'Loom & Form RS Puram Atelier',
    address: '42 Diwan Bahadur Road, RS Puram, Coimbatore, Tamil Nadu 641002',
    hours: 'Tue – Sat: 10:30 AM – 7:30 PM · Sun: 11:30 AM – 6:00 PM',
    email: 'care@loomandform.in',
    phone: '+91 422 254 8190',
  },
  shippingSummary:
    'Complimentary express carbon-neutral shipping across India on orders over ₹4,999. Dispatched within 24 hours from our Coimbatore studio.',
  returnsSummary:
    '30-day complimentary returns and instant size exchanges across India on all unworn garments with original tags.',
  socialLinks: [
    { label: 'Instagram', href: '#lookbook' },
    { label: 'Pinterest', href: '#lookbook' },
    { label: 'Journal', href: '#craft' },
  ],
};

export const BRAND_PILLARS = [
  {
    title: 'Natural & Organic Fabrics',
    description:
      'Breathable Belgian linen, GOTS-certified organic cotton, and traceable Australian merino wool.',
  },
  {
    title: 'Small-Batch Tailoring',
    description:
      'Thoughtful architectural cuts sewn in limited seasonal runs designed to outlast fleeting trends.',
  },
  {
    title: '30-Day Easy Returns',
    description:
      'Complimentary express exchanges, transparent garment measurements, and prepaid return labels.',
  },
];

export const CRAFT_STORY = {
  eyebrow: 'Our Craft & Materiality',
  headline: 'Quiet garments woven in Coimbatore.',
  paragraphs: [
    'Rooted in Coimbatore’s storied textile heritage, every Loom & Form silhouette begins with the cloth itself. We partner directly with family-owned spinning and weaving mills across Tamil Nadu and specialist flax weavers to craft high-twist organic cotton, breathable linen, and fine merino wool.',
    'Rather than chasing weekly drops, our RS Puram atelier releases small-batch runs twice a year—refining collar roll, seam allowance, and pocket placement until each piece drapes effortlessly in warm coastal and highland climates alike.',
  ],
  image: '/images/craft-atelier.jpg',
  stats: [
    { value: '100%', label: 'Natural Fibers' },
    { value: '14', label: 'Tamil Nadu Workshops' },
    { value: '250', label: 'Pieces Per Run' },
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: 'lf-01',
    slug: 'belgian-linen-overshirt',
    name: 'Belgian Linen Overshirt',
    category: 'Tops & Shirts',
    price: 3990,
    tag: 'Bestseller',
    stockStatus: 'In Stock',
    fabric: '100% Belgian Flax Linen (210 gsm)',
    description:
      'A structured yet breathable layering shirt cut with dropped shoulders, natural corozo nut buttons, and deep twin chest pockets.',
    fitNotes: 'Relaxed boxy fit. Take your usual size for an easy drape over tees.',
    careInstructions: [
      'Machine wash cold on gentle cycle with mild detergent',
      'Line dry in shade to preserve natural flax luster',
      'Warm steam while slightly damp or embrace natural texture',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Raw Ivory', hex: '#EFECE6' },
      { name: 'Warm Stone', hex: '#CFC9BE' },
      { name: 'Ink Charcoal', hex: '#1E1E1D' },
    ],
    image: '/images/product-linen-overshirt.jpg',
    sizeGuide: STANDARD_TOPS_GUIDE,
  },
  {
    id: 'lf-02',
    slug: 'double-faced-wool-overcoat',
    name: 'Double-Faced Wool Overcoat',
    category: 'Outerwear',
    price: 9990,
    tag: 'New Arrival',
    stockStatus: 'Low Stock',
    fabric: '85% Traceable Merino Wool, 15% Recycled Cashmere',
    description:
      'Hand-finished unlined overcoat with architectural notch lapels, concealed horn-button closure, and deep welt pockets.',
    fitNotes: 'Tailored relaxed silhouette engineered to layer cleanly over knitwear.',
    careInstructions: [
      'Spot clean or dry clean with eco-certified solvent',
      'Brush lightly with a soft garment brush after wear',
      'Store on a wide-shouldered wooden hanger',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#2B2B2A' },
      { name: 'Oatmeal', hex: '#D6CFC2' },
    ],
    image: '/images/product-wool-coat.jpg',
    sizeGuide: STANDARD_TOPS_GUIDE,
  },
  {
    id: 'lf-03',
    slug: 'pleated-organic-twill-trousers',
    name: 'Pleated Organic Twill Trousers',
    category: 'Trousers',
    price: 4490,
    tag: 'Organic Cotton',
    stockStatus: 'In Stock',
    fabric: '100% GOTS Organic Cotton Twill (285 gsm)',
    description:
      'Double-pleated wide-leg trousers featuring an extended waist tab, horn button fly, and crisp full-length drape.',
    fitNotes: 'Mid-to-high rise with generous leg volume. True to waist measurement.',
    careInstructions: [
      'Machine wash cold inside out',
      'Hang dry from waistband clips',
      'Medium iron along front crease if desired',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Sand', hex: '#D8CEBE' },
      { name: 'Ink Black', hex: '#141414' },
      { name: 'Sage Olive', hex: '#637164' },
    ],
    image: '/images/product-pleated-trousers.jpg',
    sizeGuide: STANDARD_TROUSERS_GUIDE,
  },
  {
    id: 'lf-04',
    slug: 'fine-gauge-merino-crewneck',
    name: 'Fine-Gauge Merino Crewneck',
    category: 'Essentials',
    price: 4290,
    tag: 'Bestseller',
    stockStatus: 'In Stock',
    fabric: '100% Extra-Fine Australian Merino Wool (19.5 micron)',
    description:
      'Silky, non-itch knitwear spun from 12-gauge combed merino with linked saddle shoulders and clean tubular rib trims.',
    fitNotes: 'Regular tailored fit. Ideal under blazers or worn solo.',
    careInstructions: [
      'Hand wash cold with wool-safe wash',
      'Press excess water in a clean towel and dry flat',
      'Fold rather than hang to maintain shoulder line',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal Melange', hex: '#DDD6CA' },
      { name: 'Deep Charcoal', hex: '#262625' },
      { name: 'Forest Moss', hex: '#4A6B5D' },
    ],
    image: '/images/product-merino-knit.jpg',
    sizeGuide: STANDARD_TOPS_GUIDE,
  },
  {
    id: 'lf-05',
    slug: 'concealed-placket-poplin-shirt',
    name: 'Concealed-Placket Poplin Shirt',
    category: 'Tops & Shirts',
    price: 3490,
    tag: 'Organic Cotton',
    stockStatus: 'In Stock',
    fabric: '100% Long-Staple Organic Cotton Poplin',
    description:
      'Crisp, high-density poplin shirt with a minimalist hidden front placket, mother-of-pearl cuff buttons, and curved hem.',
    fitNotes: 'Clean modern fit with gentle taper through the torso.',
    careInstructions: [
      'Machine wash cold at 30°C with like colors',
      'Hang dry on a contoured hanger',
      'Light steam or press on cotton setting',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Optic White', hex: '#F9F9F7' },
      { name: 'Pale Mist', hex: '#DCE1E3' },
    ],
    image: '/images/product-poplin-shirt.jpg',
    sizeGuide: STANDARD_TOPS_GUIDE,
  },
  {
    id: 'lf-06',
    slug: 'belted-gabardine-trench-coat',
    name: 'Belted Gabardine Trench Coat',
    category: 'Outerwear',
    price: 8490,
    tag: 'New Arrival',
    stockStatus: 'Low Stock',
    fabric: '100% Water-Repellent Organic Cotton Gabardine',
    description:
      'All-weather minimalist trench featuring raglan sleeves, storm flap, tonal waist belt, and breathable cupro half-lining.',
    fitNotes: 'Generous A-line drape designed for effortless transitional layering.',
    careInstructions: [
      'Spot clean surface marks with a damp cloth',
      'Professional dry clean recommended',
      'Re-proof water-repellent finish every 2–3 seasons',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Stone Taupe', hex: '#C8BFAF' },
      { name: 'Espresso', hex: '#3D352E' },
    ],
    image: '/images/product-trench-coat.jpg',
    sizeGuide: STANDARD_TOPS_GUIDE,
  },
  {
    id: 'lf-07',
    slug: 'heavyweight-organic-boxy-tee',
    name: 'Heavyweight Organic Boxy Tee',
    category: 'Essentials',
    price: 1690,
    tag: 'Organic Cotton',
    stockStatus: 'In Stock',
    fabric: '100% Combed Organic Cotton Jersey (270 gsm)',
    description:
      'Substantial, garment-washed everyday tee with a high-ribbed collar that holds its shape wash after wash.',
    fitNotes: 'Slightly cropped boxy silhouette with relaxed sleeve drop.',
    careInstructions: [
      'Machine wash cold with similar shades',
      'Tumble dry low or lay flat',
      'Do not bleach',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Washed Charcoal', hex: '#333332' },
      { name: 'Chalk White', hex: '#F4F3EF' },
      { name: 'Warm Clay', hex: '#A58E7A' },
    ],
    image: '/images/product-heavyweight-tee.jpg',
    sizeGuide: STANDARD_TOPS_GUIDE,
  },
  {
    id: 'lf-08',
    slug: 'linen-cotton-drawstring-trousers',
    name: 'Linen-Cotton Drawstring Trousers',
    category: 'Trousers',
    price: 3690,
    tag: 'Bestseller',
    stockStatus: 'In Stock',
    fabric: '55% Belgian Linen, 45% Organic Cotton Slub',
    description:
      'Easy tapered trousers combining an elasticated internal drawcord waist with tailored side-seam pockets and clean ankle crop.',
    fitNotes: 'Relaxed through hip and thigh with a subtle taper to the ankle.',
    careInstructions: [
      'Machine wash cold on delicate cycle',
      'Line dry away from direct sunlight',
      'Steam lightly for a softer finish',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Forest Sage', hex: '#5A6D60' },
      { name: 'Ecru', hex: '#EAE6DD' },
      { name: 'Charcoal', hex: '#262625' },
    ],
    image: '/images/product-drawstring-trousers.jpg',
    sizeGuide: STANDARD_TROUSERS_GUIDE,
  },
];

export const LOOKBOOK_ITEMS: LookbookEntry[] = [
  {
    id: 'look-01',
    title: 'Look 01 · Morning Atelier',
    season: 'Spring / Summer Edit',
    image: '/images/hero-editorial.jpg',
    pieces: 'Belgian Linen Overshirt + Pleated Organic Twill Trousers',
    productId: 'lf-01',
  },
  {
    id: 'look-02',
    title: 'Look 02 · Architectural Wool',
    season: 'Autumn / Winter Edit',
    image: '/images/product-wool-coat.jpg',
    pieces: 'Double-Faced Wool Overcoat + Fine-Gauge Merino Crewneck',
    productId: 'lf-02',
  },
  {
    id: 'look-03',
    title: 'Look 03 · Crisp Tailoring',
    season: 'Core Collection',
    image: '/images/product-poplin-shirt.jpg',
    pieces: 'Concealed-Placket Poplin Shirt + Warm Sand Twill Trousers',
    productId: 'lf-05',
  },
  {
    id: 'look-04',
    title: 'Look 04 · Transitional Rain',
    season: 'Autumn / Winter Edit',
    image: '/images/product-trench-coat.jpg',
    pieces: 'Belted Gabardine Trench Coat + Heavyweight Organic Boxy Tee',
    productId: 'lf-06',
  },
  {
    id: 'look-05',
    title: 'Look 05 · Soft Knitwear',
    season: 'Core Collection',
    image: '/images/product-merino-knit.jpg',
    pieces: 'Fine-Gauge Merino Crewneck + Linen-Cotton Drawstring Trousers',
    productId: 'lf-04',
  },
  {
    id: 'look-06',
    title: 'Look 06 · Natural Materiality',
    season: 'Atelier Archive',
    image: '/images/craft-atelier.jpg',
    pieces: 'Undyed Flax, Organic Twill & Combed Merino Textiles',
    productId: 'lf-03',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-01',
    author: 'Ananya K.',
    location: 'Coimbatore, TN',
    rating: 5,
    fitNote: 'True to size · Breathable 210gsm Belgian linen',
    quote:
      'The Belgian Linen Overshirt has replaced three jackets in my wardrobe. The drape is structured enough for studio meetings yet airy in Tamil Nadu summers.',
    purchasedItem: 'Belgian Linen Overshirt (Raw Ivory)',
  },
  {
    id: 'rev-02',
    author: 'Karthik R.',
    location: 'Chennai, TN',
    rating: 5,
    fitNote: 'Relaxed waist · Crisp wide-leg drape',
    quote:
      'Finally found organic cotton trousers that hold a sharp pleat without feeling stiff. The fabric weight is substantial and the stitching is immaculate.',
    purchasedItem: 'Pleated Organic Twill Trousers (Warm Sand)',
  },
  {
    id: 'rev-03',
    author: 'Meera S.',
    location: 'Bengaluru, KA',
    rating: 5,
    fitNote: 'True to size · Zero itch against skin',
    quote:
      'The Merino Crewneck feels like a quiet luxury piece at a fair price. Even after months of wear and gentle hand-washing, there is zero pilling.',
    purchasedItem: 'Fine-Gauge Merino Crewneck (Oatmeal Melange)',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do Loom & Form garments fit?',
    answer:
      'Our silhouettes lean toward a relaxed, architectural drape. Each product card includes a Quick View with exact garment measurements in inches.',
  },
  {
    question: 'What is your shipping and return policy?',
    answer:
      'Orders over ₹4,999 ship free across India via express courier from Coimbatore. Unworn items with tags may be returned or exchanged within 30 days at no cost.',
  },
  {
    question: 'Do you offer wholesale or boutique partnerships?',
    answer:
      'Yes. We partner with select independent boutiques worldwide. Use the Wholesale / Stockist tab below to request our seasonal line sheet.',
  },
];
