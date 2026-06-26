import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/lib/products'

export function CategoryStrip() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            Shop by category
          </h2>
          <p className="mt-2 text-muted-foreground">
            Curated lineups across the categories people search most.
          </p>
        </div>
        <Link
          href="/search"
          className="hidden shrink-0 text-sm font-medium text-primary hover:underline sm:inline"
        >
          View all
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((c) => (
          <Link
            key={c.name}
            href={`/search?category=${encodeURIComponent(c.name)}`}
            className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
          >
            <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
            <div className="mt-10">
              <p className="font-semibold leading-tight">{c.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.tagline}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
