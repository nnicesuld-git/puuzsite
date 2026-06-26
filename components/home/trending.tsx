import Link from 'next/link'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

export function Trending() {
  const top = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 8)

  return (
    <section className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary">Trending now</p>
            <h2 className="mt-1 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              The most-rated pieces in the world
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden shrink-0 text-sm font-medium text-primary hover:underline sm:inline"
          >
            See all
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {top.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      </div>
    </section>
  )
}
