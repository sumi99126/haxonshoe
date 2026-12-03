export type Product = {
  id: string;
  name: string;
  subtitle?: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount?: number;
  sizes: number[];
  colors: string[];
  inStock: boolean;
  image: string;
  badge?: string;
  badgeType?: 'new' | 'discount' | 'hot';
  sku?: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'ON CLOUDMONSTER STEALTH',
    subtitle: 'Performance Running',
    brand: 'On Running',
    category: 'Running',
    price: 180.0,
    rating: 4.9,
    reviewCount: 94,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: ['Black', 'Stealth Grey'],
    inStock: true,
    image: '/images/products/cloudmonster.jpg',
    badge: 'NEW',
    badgeType: 'new',
    sku: 'HX-ON-CM-2026',
    description:
      'Max-cushioned performance running shoe featuring oversized CloudTec pods and a snappy Speedboard for effortless forward momentum on long road runs.',
  },
  {
    id: 'prod-2',
    name: 'NIKE AIR FORCE 1 SUEDE',
    subtitle: 'Classic Lifestyle',
    brand: 'Nike',
    category: 'Men',
    price: 120.0,
    rating: 4.8,
    reviewCount: 112,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ['Tan Suede', 'Sail'],
    inStock: true,
    image: '/images/products/af1_suede.jpg',
    sku: 'HX-NK-AF1S-2026',
    description:
      'Timeless low-top court silhouette wrapped in soft brushed suede with encapsulated Air cushioning and a durable rubber pivot-circle outsole.',
  },
  {
    id: 'prod-3',
    name: 'AIR JORDAN 1 LOW DENIM',
    subtitle: 'Heritage Basketball',
    brand: 'Jordan',
    category: 'Men',
    price: 145.0,
    oldPrice: 165.0,
    rating: 4.9,
    reviewCount: 87,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: ['Washed Denim', 'White'],
    inStock: true,
    image: '/images/products/jordan1_denim.jpg',
    badge: '-12%',
    badgeType: 'discount',
    sku: 'HX-JD-1LD-2026',
    description:
      'Heritage Jordan 1 Low crafted with washed denim overlays, crisp leather underlays, and classic Nike Air heel cushioning for everyday street style.',
  },
  {
    id: 'prod-4',
    name: 'ON CLOUDTILT ALL WHITE',
    subtitle: 'Daily Comfort',
    brand: 'On Running',
    category: 'Casual',
    price: 160.0,
    rating: 4.7,
    reviewCount: 73,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ['All White'],
    inStock: true,
    image: '/images/products/cloudtilt.jpg',
    badge: 'HOT',
    badgeType: 'hot',
    sku: 'HX-ON-CTW-2026',
    description:
      'Ultra-lightweight everyday sneaker engineered with CloudTec Phase midsole technology for smooth heel-to-toe transitions during all-day city walking.',
  },
  {
    id: 'prod-5',
    name: 'NEW BALANCE 9060 OLIVE',
    subtitle: 'Retro Lifestyle',
    brand: 'New Balance',
    category: 'Men',
    price: 150.0,
    rating: 4.8,
    reviewCount: 105,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: ['Olive', 'Grey'],
    inStock: true,
    image: '/images/products/nb9060_olive.jpg',
    sku: 'HX-NB-9060O-2026',
    description:
      'Futuristic take on classic 99X heritage featuring layered suede and breathable mesh over a sculpted dual-density ABZORB and SBS midsole.',
  },
  {
    id: 'prod-6',
    name: 'NIKE DUNK LOW FOREST',
    subtitle: 'Streetwear Classic',
    brand: 'Nike',
    category: 'Men',
    price: 115.0,
    rating: 4.8,
    reviewCount: 142,
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    colors: ['Forest Green', 'White'],
    inStock: true,
    image: '/images/products/dunk_green.jpg',
    sku: 'HX-NK-DKF-2026',
    description:
      'Iconic 1980s hardwood silhouette updated in crisp white leather with forest green overlays, a padded low-cut collar, and classic cupsole traction.',
  },
  {
    id: 'prod-7',
    name: 'ADIZERO SL SPEED',
    subtitle: 'Marathon Trainer',
    brand: 'Adidas',
    category: 'Running',
    price: 220.0,
    rating: 4.9,
    reviewCount: 76,
    sizes: [41, 42, 43, 44, 45, 46],
    colors: ['Core Black', 'Solar Red'],
    inStock: true,
    image: '/images/img2.png',
    sku: 'HX-AD-AZSL-2026',
    description:
      'Engineered for maximum speed and lightweight comfort. Lightstrike Pro foam midsole delivers exceptional energy return on every stride.',
  },
  {
    id: 'prod-8',
    name: 'AIR FORCE 1 GOLD EDITION',
    subtitle: 'Limited Edition',
    brand: 'Nike',
    category: 'Men',
    price: 250.0,
    rating: 5.0,
    reviewCount: 128,
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ['Black', 'White', 'Metallic Gold'],
    inStock: true,
    image: '/images/img1.png',
    badge: 'NEW',
    badgeType: 'new',
    sku: 'HX-AF1-GLD-2026',
    description:
      'Engineered with premium full-grain leather, metallic gold foil swoosh overlays, and encapsulated Air-sole cushioning. The Air Force 1 Gold Edition blends heritage basketball style with modern street luxury.',
  },
  {
    id: 'prod-9',
    name: 'CROCS ECHO CLOG BLACK',
    subtitle: 'Street Foam Clog',
    brand: 'Crocs',
    category: 'Crocs',
    price: 80.0,
    rating: 4.7,
    reviewCount: 61,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ['Black'],
    inStock: true,
    image: '/images/categories/crocs.jpg',
    sku: 'HX-CR-ECB-2026',
    description:
      'Boldly sculpted street clog molded from lightweight Croslite foam with a plush LiteRide footbed and pivotable heel strap for effortless slip-on comfort.',
  },
  {
    id: 'prod-10',
    name: 'ASICS GEL-KAYANO 30',
    subtitle: 'Stability Running',
    brand: 'Asics',
    category: 'Running',
    price: 160.0,
    rating: 4.9,
    reviewCount: 89,
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: ['Black', 'Glow Yellow'],
    inStock: true,
    image: '/images/categories/running.jpg',
    badge: 'NEW',
    badgeType: 'new',
    sku: 'HX-AS-GK30-2026',
    description:
      'Adaptive stability trainer built with 4D Guidance System support, FF BLAST PLUS ECO cushioning, and Rearfoot PureGEL for smooth distance miles.',
  },
  {
    id: 'prod-11',
    name: 'YEEZY SLIDE ONYX',
    subtitle: 'Minimalist Comfort',
    brand: 'Adidas',
    category: 'Slides',
    price: 110.0,
    rating: 4.8,
    reviewCount: 118,
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    colors: ['Onyx'],
    inStock: true,
    image: '/images/categories/slides.jpg',
    sku: 'HX-AD-YSO-2026',
    description:
      'One-piece injected EVA foam slide featuring a minimalist contoured footbed and grooved shark-tooth outsole for cushioned recovery wear.',
  },
  {
    id: 'prod-12',
    name: 'NIKE AIR MAX PLUS KIDS',
    subtitle: 'Youth Lifestyle',
    brand: 'Nike',
    category: 'Kids',
    price: 135.0,
    rating: 4.7,
    reviewCount: 54,
    sizes: [34, 35, 36, 37, 38, 39],
    colors: ['Black', 'University Red'],
    inStock: true,
    image: '/images/categories/kids.jpg',
    sku: 'HX-NK-AMPK-2026',
    description:
      'Youth-sized Tuned Air runner with wavy TPU cage overlays, breathable mesh upper, and visible Air cushioning built for active all-day play.',
  },
  {
    id: 'prod-13',
    name: 'Air Force 1 Traces Edition',
    subtitle: 'Custom Street Edition',
    brand: 'Nike',
    category: 'Men',
    price: 240.0,
    rating: 5.0,
    reviewCount: 64,
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ['White', 'Black', 'Red'],
    inStock: true,
    image: '/images/img3.png',
    sku: 'HX-AF1-TRC-2026',
    description:
      'Custom street graphic aesthetic with bold contrast swoosh. Crafted with durable upper leather and signature Air-sole unit for all-day wear.',
  },
];

export const bestSellerIds: string[] = [
  'prod-1',
  'prod-2',
  'prod-3',
  'prod-4',
  'prod-5',
  'prod-6',
  'prod-7',
  'prod-8',
];

export const latestProductIds: string[] = [
  'prod-3',
  'prod-1',
  'prod-2',
  'prod-5',
  'prod-6',
];

export const heroProductIds: string[] = ['prod-8', 'prod-7', 'prod-13'];

export const categoryOptions: string[] = [
  'All',
  'Men',
  'Kids',
  'Running',
  'Casual',
  'Slides',
  'Crocs',
];

export const brandOptions: string[] = [
  'All',
  'Nike',
  'Jordan',
  'On Running',
  'New Balance',
  'Adidas',
  'Crocs',
  'Asics',
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);
