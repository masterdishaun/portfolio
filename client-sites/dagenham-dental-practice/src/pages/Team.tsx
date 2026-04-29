import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, User } from 'lucide-react'
import { TEAM } from '../lib/constants'

export default function Team() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-light via-white to-white pt-44 pb-28 md:pt-52 md:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our Team
            </p>
            <h1 className="font-serif text-4xl leading-tight text-dark md:text-5xl">
              Meet the{' '}
              <span className="text-primary">Dagenham Dental</span> Team
            </h1>
            <div className="mx-auto my-6 line-accent" />
            <p className="text-lg leading-relaxed text-muted">
              Our dedicated team of dental professionals treat all patients with
              respect, dignity and compassion. Every clinical member is registered
              with the General Dental Council.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, i) => (
              <div
                key={member.name}
                className={`reveal reveal-delay-${(i % 3) + 1} card-lift group overflow-hidden rounded-[20px] border border-border bg-white`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 to-surface">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <User className="h-20 w-20 text-primary/20" />
                    </div>
                  )}
                </div>
                <div className="p-7">
                  <h3 className="text-lg font-semibold text-dark">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {member.role}
                  </p>
                  {member.qualifications && (
                    <p className="mt-1 text-xs text-muted">
                      {member.qualifications}
                    </p>
                  )}
                  {member.gdc && (
                    <p className="mt-2 text-xs text-muted">
                      GDC: {member.gdc}
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GDC Notice */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
              <ExternalLink className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-dark">
                General Dental Council
              </p>
              <p className="text-sm text-muted">
                All clinical members of the Dagenham Dental team are registered
                with the GDC. Visit{' '}
                <a
                  href="https://www.gdc-uk.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-2 transition-colors hover:text-primary-dark"
                >
                  www.gdc-uk.org
                </a>{' '}
                to verify registrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal rounded-[20px] bg-primary p-12 text-center md:p-20">
            <h2 className="font-serif text-3xl text-white md:text-4xl">
              Want to Join Our Team?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/70">
              If you're committed to providing exceptional dental care and
              making a positive impact, we'd love to hear from you.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Get in Touch <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
