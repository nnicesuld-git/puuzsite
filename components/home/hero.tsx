import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 text-center sm:pt-24">
        <Link
          href="/search"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Sparkles className="size-3.5 text-primary" />
          AI-powered style discovery
        </Link>

        <h1 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Wear what the world loves.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Tell Marque what you want to wear — football boots, sneakers, a winter
          coat — and instantly discover the latest, highest-rated pieces from the
          brands everyone&apos;s talking about.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/search"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Start discovering
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/about"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-medium transition-colors hover:bg-secondary"
          >
            How it works
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5">
        <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-b from-secondary/60 to-card sm:aspect-[16/8]">
          <Image
            src="/products/hero-sneaker.png"
            alt="A premium athletic sneaker presented in a minimalist studio"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain p-6 sm:p-10"
          />
        </div>
      </div>
    </section>
  )
}
