export interface MenuProduct {
  id: string;
  name: string;
  price: string;
  tagline: string;
  notes: string;
  image: string;
  accentLabel: string;
  parabolaVariant: 'left' | 'right';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  spanClass: string;
  aspectClass: string;
  parallaxSpeed: number;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export const SIGNATURE_FAVOURITES: MenuProduct[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    price: '₹180',
    tagline: 'Rich • Creamy • Classic',
    notes: 'Double ristretto pulled from medium-dark Arabica, folded into steamed microfoam with fine cocoa dust.',
    image: '/images/menu-cappuccino.jpg',
    accentLabel: '01 / HOUSE CLASSIC',
    parabolaVariant: 'left',
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    price: '₹160',
    tagline: 'Cool • Bold • Refreshing',
    notes: 'Slow-steeped 18-hour cold brew poured over hand-cracked crystal ice with ribbons of chilled cream.',
    image: '/images/menu-iced-coffee.jpg',
    accentLabel: '02 / CHILLED SIGNATURE',
    parabolaVariant: 'right',
  },
  {
    id: 'mocha-delight',
    name: 'Mocha Delight',
    price: '₹220',
    tagline: 'Chocolate • Coffee • Indulgent',
    notes: 'Single-origin 70% dark chocolate ganache melted beneath a velvety double shot and shaved cacao.',
    image: '/images/menu-mocha.jpg',
    accentLabel: '03 / CACAO INFUSION',
    parabolaVariant: 'left',
  },
  {
    id: 'caramel-frappe',
    name: 'Caramel Frappe',
    price: '₹240',
    tagline: 'Sweet • Smooth • Chilled',
    notes: 'Velvet-blended espresso and Madagascar vanilla cream finished with house-salted amber caramel.',
    image: '/images/menu-caramel-frappe.jpg',
    accentLabel: '04 / VELVET BLEND',
    parabolaVariant: 'right',
  },
];

export const ABOUT_FEATURES = [
  {
    id: 'beans',
    title: 'Premium Beans',
    subtitle: 'Small-batch high-altitude Arabica roasted weekly in-house for peak aroma and crema.',
    icon: 'bean',
  },
  {
    id: 'ingredients',
    title: 'Fresh Ingredients',
    subtitle: 'House-simmered caramel, pure dark cacao, and farm-fresh milk steamed to silky perfection.',
    icon: 'leaf',
  },
  {
    id: 'ambience',
    title: 'Cozy Ambience',
    subtitle: 'Warm timber, brass accents, and unhurried morning light designed for lingering conversations.',
    icon: 'flame',
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'latte-art',
    title: 'Morning Microfoam',
    category: 'Latte Art',
    image: '/images/gallery-latte-art.jpg',
    spanClass: 'md:col-span-5 md:row-span-2',
    aspectClass: 'aspect-[4/5] md:aspect-auto md:h-full',
    parallaxSpeed: -24,
  },
  {
    id: 'pourover',
    title: 'Slow Pour Extraction',
    category: 'Coffee Preparation',
    image: '/images/gallery-pourover.jpg',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
    parallaxSpeed: 18,
  },
  {
    id: 'beans',
    title: 'Single-Origin Roast',
    category: 'Coffee Close-ups',
    image: '/images/gallery-beans.jpg',
    spanClass: 'md:col-span-3',
    aspectClass: 'aspect-[4/3]',
    parallaxSpeed: -14,
  },
  {
    id: 'dessert',
    title: 'Artisanal Pastry & Tart',
    category: 'Desserts',
    image: '/images/gallery-dessert.jpg',
    spanClass: 'md:col-span-3',
    aspectClass: 'aspect-[4/3]',
    parallaxSpeed: 22,
  },
  {
    id: 'roastery-bar',
    title: 'The Espresso Bar',
    category: 'Café Interiors',
    image: '/images/gallery-roastery-bar.jpg',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
    parallaxSpeed: -16,
  },
];
