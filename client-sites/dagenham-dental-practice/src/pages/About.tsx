import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Award, Users, Heart, Clock, CheckCircle } from 'lucide-react'
import { SITE } from '../lib/constants'

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-light via-white to-white pt-44 pb-28 md:pt-52 md:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              About Us
            </p>
            <h1 className="font-serif text-4xl leading-tight text-dark md:text-5xl">
              A Century of Dental Excellence in{' '}
              <span className="text-primary">Dagenham</span>
            </h1>
            <div className="mx-auto my-6 line-accent" />
            <p className="text-lg leading-relaxed text-muted">
              {SITE.heritage}. We combine decades of experience with modern
              techniques to deliver outstanding dental care for the whole family.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="reveal">
              <div className="aspect-[4/3] overflow-hidden rounded-[20px] shadow-lg">
                <img
                  src="/practice-interior.jpg"
                  alt="Dagenham Dental Practice"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <div className="reveal reveal-delay-2">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Our Story
              </p>
              <h2 className="font-serif text-3xl leading-tight text-dark md:text-4xl">
                Heritage Meets Modern Care
              </h2>
              <div className="my-6 line-accent" />
              <p className="mb-6 text-base leading-relaxed text-muted">
                There has been an established dental practice at 221 Heathway
                for almost a century. Dagenham Dental strives to continue this
                heritage with a wide range of NHS and cosmetic procedures
                carried out with quality, precision and compassion, in a family
                setting.
              </p>
              <p className="mb-6 text-base leading-relaxed text-muted">
                Our dental professionals treat all patients with respect and
                dignity and will put you at ease. Contact or visit us and join
                the family!
              </p>
              <p className="text-base leading-relaxed text-muted">
                We involve our patients in all aspects of their care and ensure
                that their needs and preferences are considered. We ensure a
                safe environment by undertaking risk assessments and managing
                potential hazards within the practice. We provide disabled access
                and monitor the quality of the service we provide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BDA Good Practice */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="reveal order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                <Shield className="h-3.5 w-3.5" />
                Quality Assured
              </div>
              <h2 className="mt-6 font-serif text-3xl leading-tight text-dark md:text-4xl">
                BDA Good Practice Member
              </h2>
              <div className="my-6 line-accent" />
              <p className="mb-6 text-base leading-relaxed text-muted">
                Dagenham Dental is a proud member of BDA Good Practice. We keep
                up to date with standards of good practice and provide the best
                care for our patients.
              </p>
              <p className="mb-8 text-base leading-relaxed text-muted">
                Being a member, we are assessed periodically by the British
                Dental Association to ensure our practice continues to meet
                quality assurance standards.
              </p>
              <ul className="space-y-4">
                {[
                  'Periodically assessed by the BDA',
                  'Patient-centred care approach',
                  'Ongoing professional development for all staff',
                  'Risk assessments and safe environment',
                  'Disabled access provided',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal order-1 lg:order-2">
              <div className="flex aspect-square items-center justify-center rounded-[20px] bg-gradient-to-br from-primary/10 to-primary/5 shadow-lg">
                <div className="text-center">
                  <Shield className="mx-auto mb-4 h-24 w-24 text-primary/30" />
                  <p className="text-lg font-semibold text-primary/50">
                    BDA Good Practice
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our Values
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl">
              What Sets Us Apart
            </h2>
            <div className="mx-auto my-6 line-accent" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Heart,
                title: 'Patient-Centred Care',
                desc: 'We prioritise the well-being and comfort of our patients, offering personalised treatments and a supportive environment.',
              },
              {
                icon: Award,
                title: 'Clinical Excellence',
                desc: 'Our team maintains the highest professional standards through ongoing training and BDA-assessed quality benchmarks.',
              },
              {
                icon: Users,
                title: 'Family Setting',
                desc: 'We treat patients of all ages with respect and dignity in a warm, welcoming family practice environment.',
              },
              {
                icon: Shield,
                title: 'Safety First',
                desc: 'Regular risk assessments, stringent hygiene protocols and comprehensive infection control procedures.',
              },
              {
                icon: Clock,
                title: 'Accessible Care',
                desc: 'NHS and private treatments available. Disabled access provided. Open Monday to Friday, 9am to 5:30pm.',
              },
              {
                icon: CheckCircle,
                title: 'Continuous Improvement',
                desc: 'We actively seek patient feedback and monitor service quality to identify opportunities for improvement.',
              },
            ].map((value, i) => (
              <div
                key={value.title}
                className={`reveal reveal-delay-${(i % 3) + 1} card-lift rounded-[20px] border border-border bg-white p-8`}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                  <value.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-dark">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-28 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <div className="reveal">
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Join the Dagenham Dental Family
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              Whether you're a new or returning patient, our team is here to
              welcome you with open arms and exceptional care.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
              >
                Meet the Team <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
