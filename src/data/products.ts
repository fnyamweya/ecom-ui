export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  category: string;
}

export const featuredProducts: Product[] = [
  {
    id: "noir-velvet",
    name: "Noir Velvet",
    description: "Dark amber, tonka bean & smoky oud",
    price: 58,
    image: "https://images.unsplash.com/photo-1602607616910-2fb77309c1c1?w=600&h=720&fit=crop&q=80",
    badge: "Best Seller",
    rating: 4.9,
    reviewCount: 324,
    category: "Signature Collection",
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    description: "Warm saffron, honey & sun-dried fig",
    price: 52,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&h=720&fit=crop&q=80",
    rating: 4.8,
    reviewCount: 218,
    category: "Signature Collection",
  },
  {
    id: "wild-botanica",
    name: "Wild Botanica",
    description: "Fresh eucalyptus, wild lavender & cedar",
    price: 48,
    originalPrice: 62,
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=600&h=720&fit=crop&q=80",
    badge: "Sale",
    rating: 4.7,
    reviewCount: 156,
    category: "Garden Collection",
  },
  {
    id: "cashmere-mist",
    name: "Cashmere Mist",
    description: "Soft sandalwood, white musk & vanilla orchid",
    price: 58,
    image: "https://images.unsplash.com/photo-1608181831718-2501980ce078?w=600&h=720&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 287,
    category: "Luxe Collection",
  },
];

export const curatedCollection: Product[] = [
  {
    id: "midnight-garden",
    name: "Midnight Garden",
    description: "Night-blooming jasmine, tuberose & dark berries",
    price: 54,
    image: "https://images.unsplash.com/photo-1599446220456-3cf9ff055965?w=600&h=720&fit=crop&q=80",
    badge: "New",
    rating: 4.8,
    reviewCount: 42,
    category: "Limited Edition",
  },
  {
    id: "coastal-driftwood",
    name: "Coastal Driftwood",
    description: "Sea salt, sun-bleached wood & white tea",
    price: 48,
    image: "https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?w=600&h=720&fit=crop&q=80",
    rating: 4.6,
    reviewCount: 198,
    category: "Essentials",
  },
  {
    id: "fireside-ritual",
    name: "Fireside Ritual",
    description: "Smoked birch, clove & aged leather",
    price: 62,
    image: "https://images.unsplash.com/photo-1543006077-1c0b4c7e0794?w=600&h=720&fit=crop&q=80",
    badge: "Limited",
    rating: 4.9,
    reviewCount: 89,
    category: "Luxe Collection",
  },
  {
    id: "morning-ritual",
    name: "Morning Ritual",
    description: "Bergamot, white sage & dewy greens",
    price: 44,
    originalPrice: 56,
    image: "https://images.unsplash.com/photo-1600985404021-e6bc1e931659?w=600&h=720&fit=crop&q=80",
    badge: "Sale",
    rating: 4.7,
    reviewCount: 163,
    category: "Essentials",
  },
];
