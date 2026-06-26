import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <span className="text-lg font-semibold tracking-tight">
              Marque<span className="text-primary">.</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The world&apos;s most-loved brands and the pieces worth wearing,
              ranked and ready to discover.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Explore"
              links={[
                { href: '/', label: 'Home' },
                { href: '/search', label: 'Search' },
                { href: '/about', label: 'About' },
              ]}
            />
            <FooterCol
              title="Categories"
              links={[
                { href: '/search?category=Football+Boots', label: 'Football Boots' },
                { href: '/search?category=Sneakers', label: 'Sneakers' },
                { href: '/search?category=Running', label: 'Running' },
              ]}
            />
            <FooterCol
              title="Contact"
              links={[
                { href: 'mailto:hello@marque.example', label: 'hello@marque.example' },
                { href: 'tel:+18005550199', label: '+1 (800) 555-0199' },
              ]}
            />
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Marque. A demo discovery experience. All
          brand names belong to their respective owners.
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string }[]
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
