export type Category =
  | 'Football Boots'
  | 'Sneakers'
  | 'Running'
  | 'Outerwear'
  | 'Tops'

export interface Product {
  id: string
  name: string
  brand: string
  category: Category
  price: number
  rating: number
  reviews: number
  badge?: 'Top Rated' | 'Trending' | 'New' | 'Editor’s Pick'
  blurb: string
  tags: string[]
  image: string
}

export const categories: { name: Category; tagline: string }[] = [
  { name: 'Football Boots', tagline: 'Built for the pitch' },
  { name: 'Sneakers', tagline: 'Everyday icons' },
  { name: 'Running', tagline: 'Engineered for speed' },
  { name: 'Outerwear', tagline: 'Stay covered, stay sharp' },
  { name: 'Tops', tagline: 'Essentials, elevated' },
]

export const products: Product[] = [
  // Football Boots
  {
    id: 'phantom-gx',
    name: 'Phantom GX Elite',
    brand: 'Nike',
    category: 'Football Boots',
    price: 274.99,
    rating: 4.8,
    reviews: 2140,
    badge: 'Top Rated',
    blurb: 'Grip-textured strike zone for relentless precision on firm ground.',
    tags: ['football', 'soccer', 'boots', 'cleats', 'firm ground', 'striker'],
    image: '/products/phantom.png',
  },
  {
    id: 'predator-elite',
    name: 'Predator Elite',
    brand: 'adidas',
    category: 'Football Boots',
    price: 279.99,
    rating: 4.7,
    reviews: 1875,
    badge: 'Trending',
    blurb: 'HybridTouch upper with rubber strike fins for vicious swerve.',
    tags: ['football', 'soccer', 'boots', 'cleats', 'control', 'midfield'],
    image: '/products/predator.png',
  },
  {
    id: 'future-ultimate',
    name: 'Future Ultimate',
    brand: 'Puma',
    category: 'Football Boots',
    price: 259.99,
    rating: 4.6,
    reviews: 980,
    badge: 'New',
    blurb: 'Adaptive FUZIONFIT360 band locks the foot for explosive cuts.',
    tags: ['football', 'soccer', 'boots', 'cleats', 'agility', 'winger'],
    image: '/products/future.png',
  },
  // Sneakers
  {
    id: 'air-force-1',
    name: 'Air Force 1 ’07',
    brand: 'Nike',
    category: 'Sneakers',
    price: 114.99,
    rating: 4.9,
    reviews: 9320,
    badge: 'Top Rated',
    blurb: 'The all-white original. A blank canvas that never goes out of style.',
    tags: ['sneakers', 'casual', 'white', 'street', 'classic', 'everyday'],
    image: '/products/af1.png',
  },
  {
    id: 'samba-og',
    name: 'Samba OG',
    brand: 'adidas',
    category: 'Sneakers',
    price: 99.99,
    rating: 4.8,
    reviews: 7610,
    badge: 'Trending',
    blurb: 'Gum-soled terrace icon bridging the pitch and the pavement.',
    tags: ['sneakers', 'casual', 'retro', 'street', 'low top', 'everyday'],
    image: '/products/samba.png',
  },
  {
    id: 'nb-550',
    name: '550',
    brand: 'New Balance',
    category: 'Sneakers',
    price: 119.99,
    rating: 4.7,
    reviews: 4180,
    badge: 'Editor’s Pick',
    blurb: 'Court-born ’80s silhouette reborn with crisp leather panels.',
    tags: ['sneakers', 'casual', 'retro', 'basketball', 'green', 'everyday'],
    image: '/products/nb550.png',
  },
  {
    id: 'jordan-1',
    name: 'Air Jordan 1 Retro High',
    brand: 'Jordan',
    category: 'Sneakers',
    price: 179.99,
    rating: 4.9,
    reviews: 12400,
    badge: 'Top Rated',
    blurb: 'The high-top that started a culture. Bold blocking, timeless lines.',
    tags: ['sneakers', 'high top', 'basketball', 'street', 'collector', 'bold'],
    image: '/products/jordan1.png',
  },
  // Running
  {
    id: 'vaporfly-3',
    name: 'Vaporfly 3',
    brand: 'Nike',
    category: 'Running',
    price: 269.99,
    rating: 4.8,
    reviews: 3260,
    badge: 'Top Rated',
    blurb: 'Carbon-plated race-day weapon built to chase personal bests.',
    tags: ['running', 'racing', 'marathon', 'carbon', 'fast', 'lightweight'],
    image: '/products/vaporfly.png',
  },
  {
    id: 'clifton-9',
    name: 'Clifton 9',
    brand: 'Hoka',
    category: 'Running',
    price: 144.99,
    rating: 4.7,
    reviews: 5890,
    badge: 'Trending',
    blurb: 'Plush, balanced cushioning for effortless everyday mileage.',
    tags: ['running', 'daily trainer', 'cushioned', 'comfort', 'long run'],
    image: '/products/clifton.png',
  },
  {
    id: 'cloudmonster',
    name: 'Cloudmonster',
    brand: 'On',
    category: 'Running',
    price: 169.99,
    rating: 4.6,
    reviews: 2730,
    badge: 'New',
    blurb: 'Oversized CloudTec pods deliver a bouncy, energetic ride.',
    tags: ['running', 'daily trainer', 'cushioned', 'bouncy', 'street'],
    image: '/products/cloudmonster.png',
  },
  // Outerwear
  {
    id: 'nuptse',
    name: 'Nuptse 1996 Puffer',
    brand: 'The North Face',
    category: 'Outerwear',
    price: 320.0,
    rating: 4.8,
    reviews: 4520,
    badge: 'Trending',
    blurb: '700-fill down warmth wrapped in an unmistakable retro shell.',
    tags: ['jacket', 'puffer', 'winter', 'warm', 'down', 'cold weather'],
    image: '/products/nuptse.png',
  },
  {
    id: 'beta-jacket',
    name: 'Beta Shell',
    brand: 'Arc’teryx',
    category: 'Outerwear',
    price: 450.0,
    rating: 4.9,
    reviews: 1980,
    badge: 'Editor’s Pick',
    blurb: 'GORE-TEX hardshell that shrugs off storms without the bulk.',
    tags: ['jacket', 'shell', 'waterproof', 'hiking', 'rain', 'technical'],
    image: '/products/beta.png',
  },
  {
    id: 'detroit',
    name: 'Detroit Jacket',
    brand: 'Carhartt WIP',
    category: 'Outerwear',
    price: 218.0,
    rating: 4.7,
    reviews: 2640,
    badge: 'Top Rated',
    blurb: 'Rugged organic-canvas workwear with a corduroy collar.',
    tags: ['jacket', 'workwear', 'canvas', 'street', 'durable', 'casual'],
    image: '/products/detroit.png',
  },
  // Tops
  {
    id: 'stussy-hoodie',
    name: 'Stock Logo Hoodie',
    brand: 'Stüssy',
    category: 'Tops',
    price: 130.0,
    rating: 4.6,
    reviews: 1840,
    badge: 'Trending',
    blurb: 'Heavyweight fleece hoodie with that effortless skate-rooted look.',
    tags: ['hoodie', 'fleece', 'street', 'casual', 'warm', 'layer'],
    image: '/products/hoodie.png',
  },
  {
    id: 'uniqlo-u-tee',
    name: 'U Crew Neck Tee',
    brand: 'Uniqlo',
    category: 'Tops',
    price: 19.9,
    rating: 4.7,
    reviews: 8800,
    badge: 'Editor’s Pick',
    blurb: 'Supima cotton staple with a clean, slightly boxy modern cut.',
    tags: ['t-shirt', 'tee', 'cotton', 'basic', 'everyday', 'minimal'],
    image: '/products/tee.png',
  },
  {
    id: 'acne-sweatshirt',
    name: 'Face Sweatshirt',
    brand: 'Acne Studios',
    category: 'Tops',
    price: 290.0,
    rating: 4.5,
    reviews: 760,
    badge: 'New',
    blurb: 'Organic-cotton crewneck with the signature emoji face patch.',
    tags: ['sweatshirt', 'crewneck', 'designer', 'casual', 'minimal', 'layer'],
    image: '/products/sweatshirt.png',
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

/**
 * Lightweight client-side relevance search across name, brand, category and tags.
 * Returns products sorted by a simple match score, then by rating.
 */
export function searchProducts(query: string, category?: Category | 'All'): Product[] {
  const q = query.trim().toLowerCase()
  let pool = products

  if (category && category !== 'All') {
    pool = pool.filter((p) => p.category === category)
  }

  if (!q) {
    return [...pool].sort((a, b) => b.rating - a.rating)
  }

  const terms = q.split(/\s+/).filter(Boolean)

  const scored = pool
    .map((p) => {
      const haystack = [
        p.name,
        p.brand,
        p.category,
        p.blurb,
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase()

      let score = 0
      for (const term of terms) {
        if (p.name.toLowerCase().includes(term)) score += 5
        if (p.brand.toLowerCase().includes(term)) score += 4
        if (p.category.toLowerCase().includes(term)) score += 3
        if (p.tags.some((t) => t.includes(term))) score += 3
        if (haystack.includes(term)) score += 1
      }
      return { product: p, score }
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)

  return scored.map((s) => s.product)
}
