import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

const badgeStyles: Record<NonNullable<Product['badge']>, string> = {
  'Top Rated': 'bg-primary text-primary-foreground',
  Trending: 'bg-foreground text-background',
  New: 'bg-accent text-accent-foreground',
  'Editor’s Pick': 'bg-secondary text-secondary-foreground',
}

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product
  priority?: boolean
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-square overflow-hidden bg-secondary/50">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={`${product.brand} ${product.name}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-105"
          priority={priority}
        />
        {product.badge && (
          <span
            className={cn(
              'absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold',
              badgeStyles[product.badge],
            )}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {product.brand}
          </p>
          <div className="flex items-center gap-1 text-xs font-medium">
            <Star className="size-3.5 fill-primary text-primary" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">
              ({formatReviews(product.reviews)})
            </span>
          </div>
        </div>

        <h3 className="text-pretty text-[15px] font-semibold leading-snug">
          {product.name}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.blurb}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-muted-foreground">{product.category}</span>
        </div>
      </div>
    </article>
  )
}

function formatReviews(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}
