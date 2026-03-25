export interface Hotspot {
  productId: string;
  x: number; // percentage from left
  y: number; // percentage from top
}

export interface Look {
  id: string;
  title: string;
  theme: string;
  image: string;
  hotspots: Hotspot[];
}

export const looks: Look[] = [
  {
    id: 'look-1',
    title: 'URBAN VOID // 01',
    theme: 'Night-time Tokyo aesthetic, neon reflections, oversized silhouettes.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop',
    hotspots: [
      { productId: '1', x: 50, y: 30 }, // Hoodie
      { productId: '3', x: 45, y: 70 }, // Cargo Pants
    ]
  },
  {
    id: 'look-2',
    title: 'THE IDENTITY LAB // 02',
    theme: 'Brutalist concrete, clinical lighting, technical focus.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000&auto=format&fit=crop',
    hotspots: [
      { productId: '2', x: 55, y: 40 }, // Rebel Tee
      { productId: '4', x: 50, y: 15 }, // Beanie
    ]
  },
  {
    id: 'look-3',
    title: 'REBEL ARCHIVE // 03',
    theme: 'Grainy film, industrial spaces, raw aesthetic.',
    image: 'https://images.unsplash.com/photo-1529139572177-393fbf05551c?q=80&w=2000&auto=format&fit=crop',
    hotspots: [
      { productId: '5', x: 50, y: 35 }, // Void T-Shirt
      { productId: '6', x: 48, y: 25 }, // Urban Bomber
    ]
  }
];
