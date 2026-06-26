'use client'

import { useMemo, useState } from 'react'
import { Loader2, Search, Sparkles, X } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import {
  categories,
  getProductById,
  searchProducts,
  type Category,
  type Product,
} from '@/lib/products'
import { cn } from '@/lib/utils'

type SortKey = 'rating' | 'price-asc' | 'price-desc'

interface Pick {
  id: string
  reason: string
}

const filterTabs: (Category | 'All')[] = [
  'All',
  ...categories.map((c) => c.name),
]

const examples = [
  'football boots for a fast winger',
  'clean white everyday sneakers',
  'a warm jacket for city winters',
  'shoes for my first marathon',
]

export function SearchExperience({
  initialQuery = '',
  initialCategory = 'All',
}: {
  initialQuery?: string
  initialCategory?: Category | 'All'
}) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState<Category | 'All'>(initialCategory)
  const [sort, setSort] = useState<SortKey>('rating')

  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)
  const [aiIntro, setAiIntro] = useState<string | null>(null)
  const [aiPicks, setAiPicks] = useState<Pick[] | null>(null)
  const [aiSource, setAiSource] = useState<'ai' | 'curated' | null>(null)

  const results = useMemo(() => {
    const base = searchProducts(query, category)
    return [...base].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return b.rating - a.rating || b.reviews - a.reviews
    })
  }, [query, category, sort])

  const aiProducts = useMemo(() => {
    if (!aiPicks) return []
    return aiPicks
      .map((pick) => {
        const product = getProductById(pick.id)
        return product ? { product, reason: pick.reason } : null
      })
      .filter((x): x is { product: Product; reason: string } => x !== null)
  }, [aiPicks])

  async function askStylist(q?: string) {
    const finalQuery = (q ?? query).trim()
    if (!finalQuery) return
    if (q) setQuery(q)

    setAiLoading(true)
    setAiError(null)
    try {
      const res = await fetch('/api/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: finalQuery }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAiError(data.error ?? 'Something went wrong.')
        setAiIntro(null)
        setAiPicks(null)
        setAiSource(null)
        return
      }
      setAiIntro(data.intro ?? null)
      setAiPicks(data.picks ?? [])
      setAiSource(data.source === 'ai' ? 'ai' : 'curated')
    } catch {
      setAiError('The stylist is unavailable right now. Try the filters below.')
    } finally {
      setAiLoading(false)
    }
  }

  function clearAi() {
    setAiIntro(null)
    setAiPicks(null)
    setAiError(null)
    setAiSource(null)
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          What do you want to wear?
        </h1>
        <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
          Type to filter instantly, or describe a vibe and let the AI stylist
          find the best-rated match.
        </p>
      </div>

      {/* Search bar */}
      <div className="mx-auto mt-8 max-w-2xl">
        <div className="flex items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm focus-within:border-primary/50">
          <Search className="ml-2 size-5 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') askStylist()
            }}
            placeholder="e.g. football boots, white sneakers, winter jacket…"
            className="w-full bg-transparent py-2 text-[15px] outline-none placeholder:text-muted-foreground"
            aria-label="Search products"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => askStylist()}
            disabled={aiLoading || !query.trim()}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {aiLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            <span className="hidden sm:inline">Ask stylist</span>
          </button>
        </div>

        {/* Example chips */}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => askStylist(ex)}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* AI stylist result */}
      {(aiLoading || aiIntro || aiError) && (
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-primary/30 bg-accent/40 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-accent-foreground">
              <Sparkles className="size-4" />
              Marque Stylist
              {aiSource && !aiLoading && (
                <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {aiSource === 'ai' ? 'Live AI' : 'Curated'}
                </span>
              )}
            </div>
            {(aiIntro || aiError) && (
              <button
                type="button"
                onClick={clearAi}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Dismiss
              </button>
            )}
          </div>

          {aiLoading && (
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Curating the best-rated picks for you…
            </p>
          )}

          {aiError && !aiLoading && (
            <p className="mt-3 text-sm text-muted-foreground">{aiError}</p>
          )}

          {aiIntro && !aiLoading && (
            <>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed">
                {aiIntro}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {aiProducts.map(({ product, reason }) => (
                  <div key={product.id} className="flex flex-col gap-2">
                    <ProductCard product={product} />
                    <p className="px-1 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Why:{' '}
                      </span>
                      {reason}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="mt-12 flex flex-col gap-4 border-b border-border/60 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCategory(tab)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                category === tab
                  ? 'bg-foreground text-background'
                  : 'border border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-muted-foreground">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm outline-none focus:border-primary/50"
          >
            <option value="rating">Top rated</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <p className="mt-5 text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? 'result' : 'results'}
        {category !== 'All' && ` in ${category}`}
      </p>

      {results.length > 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="font-medium">No matches found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different word, or ask the stylist to interpret what you mean.
          </p>
        </div>
      )}
    </div>
  )
}
