import { useEffect, useState } from 'react'

const STORAGE_KEY = 'aria-reviews'

/**
 * Renders the rotating guest testimonial carousel.
 * Takes no arguments.
 * @returns {JSX.Element} Rendered React element.
 */
export default function GuestReviews() {
  const [reviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reviews.length < 2) return undefined
    const timer = window.setInterval(() => setActive((index) => (index + 1) % reviews.length), 5500)
    return () => window.clearInterval(timer)
  }, [reviews.length])

  function goTo(index) {
    setActive((index + reviews.length) % reviews.length)
  }

  const review = reviews[active]

  return (
    <section aria-label="Guest reviews" className="bg-paper px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl lg:px-5">
        <p className="text-[10px] uppercase tracking-[.2em] text-muted-light">Guest notes</p>
        <h2 className="mt-3 font-display text-4xl tracking-[-.04em] sm:text-5xl">
          Your stay, in your words.
        </h2>
        {review ? (
          <div
            className={`
            mt-9 min-h-56 border border-brand/15 bg-surface p-7 transition-all
            duration-700 sm:p-10
          `}
            aria-live="polite"
          >
            <p
              className="text-sm tracking-[.2em] text-accent"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {'★'.repeat(Number(review.rating) || 5)}
            </p>
            <blockquote className="mt-5 max-w-3xl font-display text-2xl leading-relaxed sm:text-3xl">
              “{review.text}”
            </blockquote>
            <p className="mt-6 text-xs text-copy">{review.name}</p>
            {reviews.length > 1 && (
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  aria-label="Previous review"
                  className={`
            grid h-9 w-9 place-items-center rounded-full border border-black/15
            transition hover:bg-brand hover:text-white
          `}
                >
                  ←
                </button>
                {reviews.map((item, index) => (
                  <button
                    type="button"
                    key={`${item.date}-${index}`}
                    onClick={() => goTo(index)}
                    aria-label={`Show review ${index + 1}`}
                    aria-current={active === index}
                    className={`h-2 rounded-full transition-all ${active === index ? 'w-6 bg-brand' : 'w-2 bg-brand/25'}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  aria-label="Next review"
                  className={`
            grid h-9 w-9 place-items-center rounded-full border border-black/15
            transition hover:bg-brand hover:text-white
          `}
                >
                  →
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="mt-8 max-w-xl text-sm leading-7 text-copy">
            Guest reviews will appear here once guests share their experience.
          </p>
        )}
      </div>
    </section>
  )
}
