import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SearchExperience } from '@/components/search/search-experience'
import { categories, type Category } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Search',
  description:
    'Search and discover the latest, highest-rated clothing and footwear from the world’s best brands.',
}

const validCategories = categories.map((c) => c.name)

function resolveCategory(value?: string): Category | 'All' {
  if (value && (validCategories as string[]).includes(value)) {
    return value as Category
  }
  return 'All'
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <SearchExperience
          initialQuery={params.q ?? ''}
          initialCategory={resolveCategory(params.category)}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
