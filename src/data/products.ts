export interface Product {
  id: string;
  name: string;
  category: 'hoodies' | 't-shirts' | 'pants' | 'accessories';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  details: string[];
  sizes: string[];
  isNew?: boolean;
  isLimited?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'IDENTITY HOODIE // 01',
    category: 'hoodies',
    price: 120,
    originalPrice: 150,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
    description: 'Heavyweight oversized hoodie with signature NARKO branding. Designed for those who define their own path.',
    details: ['100% Organic Cotton', '450GSM Heavyweight', 'Dropped Shoulders', 'Made in Portugal'],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true,
    isLimited: true
  },
  {
    id: '2',
    name: 'REBEL TEE // NOIR',
    category: 't-shirts',
    price: 55,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    description: 'Premium essential tee with a boxy fit. Minimalist aesthetic with high-density print.',
    details: ['100% Supima Cotton', '240GSM', 'Ribbed Collar', 'Pre-shrunk'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true
  },
  {
    id: '3',
    name: 'CARGO PANTS // TECH',
    category: 'pants',
    price: 180,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop',
    description: 'Technical cargo pants with multi-pocket design and adjustable straps. Streetwear meets utility.',
    details: ['Water-resistant Nylon', 'Adjustable Cuffs', '6-Pocket Layout', 'YKK Zippers'],
    sizes: ['30', '32', '34', '36'],
    isLimited: true
  },
  {
    id: '4',
    name: 'NARKO BEANIE // NEON',
    category: 'accessories',
    price: 35,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d43c9a4?q=80&w=1000&auto=format&fit=crop',
    description: 'Signature beanie with neon accent stitching. The perfect finishing touch to your identity.',
    details: ['Soft Knit Acrylic', 'One Size Fits All', 'Woven Label Branding'],
    sizes: ['OS']
  },
  {
    id: '5',
    name: 'VOID T-SHIRT // WHITE',
    category: 't-shirts',
    price: 45,
    originalPrice: 60,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    description: 'Clean white tee with subtle back embroidery. Minimalist luxury at its finest.',
    details: ['100% Cotton', 'Regular Fit', 'Embroidered Logo'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '6',
    name: 'URBAN BOMBER // 02',
    category: 'hoodies',
    price: 210,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    description: 'Classic bomber jacket silhouette with a modern streetwear twist. Insulated for warmth.',
    details: ['Quilted Lining', 'Internal Pocket', 'Heavy Duty Ribbing'],
    sizes: ['M', 'L', 'XL'],
    isLimited: true
  }
];
