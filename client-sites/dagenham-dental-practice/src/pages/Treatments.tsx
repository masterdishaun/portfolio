import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Stethoscope, Sparkles, ShieldCheck, Wrench, Droplets, Siren, AlignCenter, Heart, PoundSterling } from 'lucide-react'
import { SITE, TREATMENTS, NHS_BANDS, TREATMENT_CATEGORIES, TREATMENTS_INTRO } from '../lib/constants'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope, Sparkles, ShieldCheck, Wrench, Droplets, Siren, AlignCenter, Heart,
}

export default function Treatments() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-light via-white to-white pt-44 pb-28 md:pt-52 md:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our Treatments
            </p>
            <h1 className="font-serif text-4xl leading-tight text-dark md:text-5xl">
              Comprehensive{' '}
              <span className="text-primary">Dental Care</span>
            </h1>
            <div className="mx-auto my-6 line-accent" />
            <p className="text-lg leading-relaxed text-muted">
              {TREATMENTS_INTRO}
            </p>
          </div>
        </div>
      </section>

      {/* NHS Bands */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mb-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              NHS Treatments
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl">
              NHS Treatment Bands
            </h2>
            <div className="my-6 line-accent" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {NHS_BANDS.map((band, i) => (
              <div
                key={band.title}
                className={`reveal reveal-delay-${i + 1} card-lift rounded-[20px] border border-border bg-white p-8`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light">
                  <PoundSterling className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-dark">{band.title}</h3>
                <p className="mt-2 text-2xl font-bold text-primary">{band.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {band.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private, Hygienist, Dental Plans */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mb-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Additional Services
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl">
              Private & Specialist Care
            </h2>
            <div className="my-6 line-accent" />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {TREATMENT_CATEGORIES.map((cat, i) => {
              const Icon = ICON_MAP[cat.icon] || Stethoscope
              return (
                <div
                  key={cat.title}
                  className={`reveal reveal-delay-${i + 1} card-lift group rounded-[20px] border border-border bg-white p-8`}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light transition-colors duration-300 group-hover:bg-primary">
                    <Icon className="h-6 w-6 text-primary transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-dark">
                    {cat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {cat.description}
                  </p>
                  {cat.title === 'Private & Aesthetic Treatment' && (
                    <a
                      href="/Dagenham-Dental-Private-Fees-List.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                    >
                      View Private Fees List <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* All Treatments Grid */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mb-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Full Range
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl">
              All Our Treatments
            </h2>
            <div className="my-6 line-accent" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TREATMENTS.map((service, i) => {
              const Icon = ICON_MAP[service.icon] || Stethoscope
              return (
                <div
                  key={service.title}
                  className={`reveal reveal-delay-${(i % 4) + 1} card-lift group rounded-[20px] border border-border bg-white p-8`}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light transition-colors duration-300 group-hover:bg-primary">
                    <Icon className="h-6 w-6 text-primary transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-dark">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-28 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <div className="reveal">
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Need Dental Care?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Our friendly team is ready to help. Book an appointment or call us
              to discuss your treatment options.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${SITE.phoneFull}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
              >
                <Phone className="h-4 w-4" />
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
