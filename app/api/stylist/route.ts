import { generateText, Output } from 'ai'
import { z } from 'zod'
import { products, searchProducts, type Product } from '@/lib/products'

export const maxDuration = 30

const schema = z.object({
  intro: z
    .string()
    .describe(
      'One friendly, concise sentence summarizing what the shopper is looking for and the vibe of the picks.',
    ),
  picks: z
    .array(
      z.object({
        id: z
          .string()
          .describe('The exact product id from the provided catalog.'),
        reason: z
          .string()
          .describe('A short, specific reason (max ~18 words) why this fits.'),
      }),
    )
    .max(6)
    .describe('Ordered best-to-worst matches, best first.'),
})

const catalog = products.map((p) => ({
  id: p.id,
  name: p.name,
  brand: p.brand,
  category: p.category,
  price: p.price,
  rating: p.rating,
  blurb: p.blurb,
  tags: p.tags,
}))

function formatReviews(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}

/**
 * Deterministic, offline recommendation engine used when the AI gateway is
 * unavailable. Keeps the "Ask stylist" experience working with sensible,
 * relevance-ranked picks and human-readable reasons.
 */
function recommendLocally(query: string) {
  let matches = searchProducts(query)
  if (matches.length === 0) {
    matches = [...products].sort((a, b) => b.rating - a.rating)
  }
  const top = matches.slice(0, 4)

  const reasonFor = (p: Product, index: number): string => {
    const variants = [
      `${p.brand}'s ${p.name} leads ${p.category.toLowerCase()} right now — ${p.rating}★ from ${formatReviews(p.reviews)} reviews.`,
      `A crowd favorite in ${p.category.toLowerCase()}: ${p.blurb}`,
      `Highly rated pick (${p.rating}★) that matches your search closely.`,
      `${p.brand} keeps it dependable here — ${p.blurb}`,
    ]
    return variants[index % variants.length]
  }

  const intro = `Here are some of the best-rated picks that match "${query.trim()}" — ranked best match first.`

  return {
    intro,
    picks: top.map((p, i) => ({ id: p.id, reason: reasonFor(p, i) })),
    source: 'curated' as const,
  }
}

export async function POST(req: Request) {
  let query = ''
  try {
    const body = (await req.json()) as { query?: string }
    query = body.query ?? ''
  } catch {
    // ignore
  }

  if (!query.trim()) {
    return Response.json(
      { error: 'Please describe what you want to wear.' },
      { status: 400 },
    )
  }

  try {
    const { experimental_output } = await generateText({
      model: 'openai/gpt-5.4-mini',
      experimental_output: Output.object({ schema }),
      system:
        'You are Marque, an expert personal stylist for a clothing and footwear discovery site. ' +
        'You may ONLY recommend products that exist in the provided catalog, referenced by their exact id. ' +
        'Choose the items that best match the shopper request, weighing relevance first and rating second. ' +
        'Return between 1 and 6 picks, ordered best match first. Keep reasons specific and free of marketing fluff.',
      prompt:
        `Shopper request: "${query}"\n\n` +
        `Catalog (JSON):\n${JSON.stringify(catalog)}`,
    })

    const validIds = new Set(products.map((p) => p.id))
    const picks = (experimental_output.picks ?? []).filter((p) =>
      validIds.has(p.id),
    )

    if (picks.length === 0) {
      // Model returned nothing usable — fall back to curated picks.
      return Response.json(recommendLocally(query))
    }

    return Response.json({
      intro: experimental_output.intro,
      picks,
      source: 'ai' as const,
    })
  } catch (err) {
    // AI gateway unavailable (e.g. no billing on file) — gracefully degrade
    // to the curated engine so the feature keeps working.
    console.log('[v0] stylist AI unavailable, using curated fallback:', (err as Error).message)
    return Response.json(recommendLocally(query))
  }
}
