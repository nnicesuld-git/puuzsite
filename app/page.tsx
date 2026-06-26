import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/home/hero'
import { CategoryStrip } from '@/components/home/category-strip'
import { Trending } from '@/components/home/trending'
import { StylistCta } from '@/components/home/stylist-cta'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <CategoryStrip />
        <Trending />
        <StylistCta />
      </main>
      <SiteFooter />
    </div>
  )
}
