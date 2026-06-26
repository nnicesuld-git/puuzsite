import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function StylistCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-foreground px-6 py-14 text-center text-background sm:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3.5 py-1.5 text-xs font-medium">
            <Sparkles className="size-3.5" />
            Marque Stylist
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Not sure what to wear? Just describe it.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-background/70">
            &ldquo;Comfortable boots for a winger&rdquo; or &ldquo;a warm jacket
            for city winters&rdquo; — our AI stylist reads what you mean and
            suggests the best-rated picks with the right brand.
          </p>
          <Link
            href="/search"
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-background px-6 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
          >
            Ask the stylist
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
