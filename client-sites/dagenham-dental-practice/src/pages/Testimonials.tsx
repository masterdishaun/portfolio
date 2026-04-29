import { Link } from 'react-router-dom'
import { ArrowRight, Star, Quote } from 'lucide-react'
import { SITE, TESTIMONIALS } from '../lib/constants'

export default function Testimonials() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-light via-white to-white pt-44 pb-28 md:pt-52 md:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Testimonials
            </p>
            <h1 className="font-serif text-4xl leading-tight text-dark md:text-5xl">
              What Our{' '}
              <span className="text-primary">Patients Say</span>
            </h1>
            <div className="mx-auto my-6 line-accent" />
            <p className="text-lg leading-relaxed text-muted">
              The opinions of our patients are very important to us. They allow
              us to provide the best possible care and are invaluable in our
              continual improvement as a practice.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(SITE.googleRating) ? 'fill-accent text-accent' : 'text-border'}`}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold text-dark">{SITE.googleRating}</span>
              <span className="text-sm text-muted">
                ({SITE.googleReviews}+ Google Reviews)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 3) + 1} card-lift rounded-[20px] border border-border bg-white p-8`}
              >
                <Quote className="mb-4 h-8 w-8 text-primary/20" />
                <div className="mb-4 flex">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="mb-8 text-base italic leading-relaxed text-muted">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 border-t border-border pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">{t.name}</p>
                    <p className="text-xs text-muted">{t.gender} Patient</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Feedback */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Share Your Experience
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl">
              We Value Your Feedback
            </h2>
            <div className="mx-auto my-6 line-accent" />
            <p className="mb-6 text-base leading-relaxed text-muted">
              You can share your thoughts in the following ways:
            </p>
            <ul className="mb-8 space-y-3 text-left">
              {[
                'Our Friends and Family Box located at reception',
                'Our Suggestions Box at the practice',
                'Email us at info@dagenhamdentalpractice.co.uk',
                'Leave a review on our Google or NHS Choices page',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-muted"
                >
                  <Star className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-28 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <div className="reveal">
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Experience the Difference
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Join the hundreds of satisfied patients who trust Dagenham Dental
              Practice with their smiles.
            </p>
            <div className="mt-10">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Book Your Visit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
