import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone, Search, Sparkles, Star } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Marque helps you discover the latest, highest-rated clothing and footwear from the world’s best brands — fast.',
}

const steps = [
  {
    icon: Search,
    title: 'Tell us what you want',
    body: 'Search a category or simply describe the vibe — “boots for a winger” or “a warm winter coat.”',
  },
  {
    icon: Sparkles,
    title: 'We research the field',
    body: 'Marque scans the most-loved brands and weighs relevance, ratings and reviews to find real matches.',
  },
  {
    icon: Star,
    title: 'You get the best picks',
    body: 'Clear, ranked suggestions with the brand, price and rating — so you can choose with confidence.',
  },
]

const stats = [
  { value: '5', label: 'Curated categories' },
  { value: '50+', label: 'Trending brands tracked' },
  { value: '4.7★', label: 'Average pick rating' },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Intro */}
        <section className="mx-auto max-w-6xl px-5 pt-16 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium text-primary">About Marque</p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              The simplest way to find what the world is wearing.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Marque is a discovery experience for trending clothing and
              footwear. Instead of endless tabs and reviews, you tell us what you
              need and we surface the latest, highest-rated pieces from the brands
              that matter — all in one calm, fast place.
            </p>
          </div>

          <div className="relative mx-auto mt-12 aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-b from-secondary/60 to-card">
            <Image
              src="/products/jordan1.png"
              alt="A high-top basketball sneaker presented in a minimalist studio"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain p-8 sm:p-12"
            />
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid grid-cols-3 gap-4 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-border/60 bg-card/40">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight">
                How it works
              </h2>
              <p className="mt-3 text-muted-foreground">
                Three quiet steps between &ldquo;I need something to wear&rdquo;
                and &ldquo;that&apos;s the one.&rdquo;
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-border/70 bg-card p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <step.icon className="size-5" />
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight">
                Get in touch
              </h2>
              <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Questions, brand suggestions or partnership ideas? Reach out — a
                real person reads every message. (Demo contact details below.)
              </p>

              <ul className="mt-8 space-y-4">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value="hello@marque.example"
                  href="mailto:hello@marque.example"
                />
                <ContactRow
                  icon={Phone}
                  label="Phone"
                  value="+1 (800) 555-0199"
                  href="tel:+18005550199"
                />
                <ContactRow
                  icon={MapPin}
                  label="Studio"
                  value="221 Market Street, San Francisco, CA"
                />
              </ul>
            </div>

            <div className="rounded-3xl border border-border/70 bg-foreground p-8 text-background sm:p-10">
              <h3 className="text-balance text-2xl font-semibold tracking-tight">
                Ready to find your next favorite?
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-background/70">
                Jump into search and let the stylist do the research for you.
              </p>
              <Link
                href="/search"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-background px-6 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
              >
                Start discovering
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4 transition-colors hover:border-primary/40">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <li>
        <Link href={href}>{content}</Link>
      </li>
    )
  }
  return <li>{content}</li>
}
