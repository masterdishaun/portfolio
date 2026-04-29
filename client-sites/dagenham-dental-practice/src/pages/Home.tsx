import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Phone,
  ArrowRight,
  Star,
  Clock,
  Users,
  Heart,
  CheckCircle,
  MapPin,
} from 'lucide-react'
import { SITE, TREATMENTS, TESTIMONIALS, TEAM } from '../lib/constants'

const ease = [0.16, 1, 0.3, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.8, ease: [...ease] as [number, number, number, number] },
  }),
}

export default function Home() {
  return (
    <>
      {/* ─── HERO — dark, full-bleed, overlaps header ─── */}
      <section className="relative min-h-[600px] overflow-hidden bg-dark pt-[200px] pb-20 md:min-h-[620px] md:pt-[220px] md:pb-24">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="https://videos.pexels.com/video-files/4490311/4490311-uhd_2560_1440_25fps.mp4"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/85" />

        <div className="relative mx-auto max-w-[1540px] px-6 lg:px-12">
          <div className="flex flex-col items-start gap-16 lg:flex-row lg:items-end">
            {/* Left: headline */}
            <motion.div initial="hidden" animate="visible" className="max-w-[460px] shrink-0">
              <motion.h1
                variants={fadeUp}
                custom={0}
                className="font-serif text-5xl leading-[1.0] tracking-tight text-white md:text-6xl lg:text-7xl"
                style={{ letterSpacing: '-0.04em' }}
              >
                Your Smile,
                <br />
                <span className="text-primary">Our Passion</span>
              </motion.h1>
            </motion.div>

            {/* Right: info column */}
            <motion.div initial="hidden" animate="visible" className="flex max-w-[325px] flex-col gap-10">
              <motion.p variants={fadeUp} custom={1} className="text-base leading-relaxed text-white/60">
                {SITE.heritage}. Trusted NHS and private dental care delivered
                with compassion and professionalism by our dedicated team.
              </motion.p>
              <motion.div variants={fadeUp} custom={2}>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
                >
                  Schedule an Appointment <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── HERO CARDS — overlapping section below hero ─── */}
      <section className="relative z-10 -mt-24 pb-8">
        <div className="mx-auto flex max-w-[1470px] flex-col gap-4 px-4 lg:flex-row lg:items-stretch">
          {/* Left card — About snippet */}
          <div className="flex flex-1 flex-col justify-between gap-8 rounded-[20px] bg-white p-10 shadow-xl lg:flex-row lg:gap-16 lg:p-10 lg:pr-12">
            <div className="flex max-w-[405px] flex-col justify-between gap-6">
              <h2 className="font-serif text-2xl leading-snug text-dark md:text-3xl">
                Dedicated to Your Dental Health and Wellness
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {['Comprehensive Services', 'Experienced Professionals', 'State-of-the-Art Technology', 'Personalized Treatment Plans', 'Comfortable Relaxing Environment'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-primary/30 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats column */}
            <div className="flex flex-col justify-center gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold tracking-tight text-dark">{SITE.googleRating}</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(SITE.googleRating) ? 'fill-accent text-accent' : 'text-border'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted">{SITE.googleReviews}+ Google Reviews</p>
              </div>
              <Link to="/testimonials" className="text-sm font-medium text-primary transition-colors hover:text-primary-dark">
                Read patient stories →
              </Link>
            </div>
          </div>

          {/* Right card — CTA with image bg */}
          <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[20px] bg-primary p-10 text-white lg:max-w-[400px]">
            <div className="relative z-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-serif text-2xl leading-snug">
                Schedule your visit with us today!
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-white/60">
                Our dedicated team is here to provide you with expert dental care in a comfortable and welcoming environment.
              </p>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Schedule an Appointment <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT SECTION — side by side ─── */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-[1540px] px-6 lg:px-12">
          <div className="flex flex-col items-center gap-16 lg:flex-row">
            <div className="reveal flex-1">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                About Our Practice
              </p>
              <h2 className="font-serif text-3xl leading-tight text-dark md:text-4xl lg:text-5xl" style={{ letterSpacing: '-0.03em' }}>
                A Heritage of Care at{' '}
                <span className="text-primary">221 Heathway</span>
              </h2>
              <div className="my-8 h-[3px] w-12 bg-primary" />
              <p className="mb-6 text-base leading-relaxed text-muted">
                There has been an established dental practice at 221 Heathway
                for almost a century. Dagenham Dental strives to continue this
                heritage with a wide range of NHS and cosmetic procedures
                carried out with quality, precision and compassion in a family
                setting.
              </p>
              <p className="mb-8 text-base leading-relaxed text-muted">
                Our dental professionals treat all patients with respect and
                dignity and will put you at ease. We are proud members of the
                BDA Good Practice scheme, regularly assessed to ensure the
                highest standards.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/about" className="btn-primary">
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={`tel:${SITE.phoneFull}`} className="btn-outline">
                  <Phone className="h-4 w-4" /> Call Us
                </a>
              </div>
            </div>

            <div className="reveal reveal-delay-2 flex-1">
              <div className="aspect-square max-w-[645px] overflow-hidden rounded-[20px] shadow-lg">
                <img
                  src="/practice-interior.jpg"
                  alt="Dagenham Dental Practice interior"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ─── */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto grid max-w-[1540px] grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4 lg:px-12 items-center">
          <a
            href="https://bda.org/goodpractice"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal reveal-delay-1 flex items-center gap-4 transition-opacity hover:opacity-80"
          >
            <img src="/bda-good-practice.png" alt="BDA Good Practice Member" className="h-14 w-auto" />
          </a>

          <a
            href="https://www.gdc-uk.org"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal reveal-delay-2 flex items-center gap-4 transition-opacity hover:opacity-80"
          >
            <img src="/gdc-logo.svg" alt="General Dental Council" className="h-12 w-auto" />
          </a>

          <div className="reveal reveal-delay-3 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-dark">{SITE.hours}</p>
              <p className="text-xs text-muted">Weekday Hours</p>
            </div>
          </div>

          <div className="reveal reveal-delay-4 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
              <Heart className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-dark">NHS & Private</p>
              <p className="text-xs text-muted">Care For All</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TREATMENTS GRID ─── */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-[1540px] px-6 lg:px-12">
          <div className="reveal mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Our Treatments
              </p>
              <h2 className="font-serif text-3xl text-dark md:text-4xl lg:text-5xl" style={{ letterSpacing: '-0.03em' }}>
                Comprehensive Dental Care
              </h2>
            </div>
            <Link to="/treatments" className="btn-outline shrink-0">
              View All Treatments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TREATMENTS.slice(0, 8).map((service, i) => (
              <div
                key={service.title}
                className={`reveal reveal-delay-${(i % 4) + 1} card-lift group rounded-[20px] border border-border bg-white p-8`}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light transition-colors group-hover:bg-primary">
                  <CheckCircle className="h-5 w-5 text-primary transition-colors group-hover:text-white" />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-dark">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM PREVIEW ─── */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-[1540px] px-6 lg:px-12">
          <div className="reveal mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our Team
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl lg:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              Meet the Dental Team
            </h2>
            <div className="mx-auto my-6 h-[3px] w-12 bg-primary" />
            <p className="mx-auto max-w-2xl text-base text-muted">
              Our dental professionals treat all patients with respect, dignity
              and compassion. Contact us and join the family!
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.slice(0, 3).map((member, i) => (
              <div
                key={member.name}
                className={`reveal reveal-delay-${i + 1} card-lift group overflow-hidden rounded-[20px] border border-border bg-white`}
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
                      <Users className="h-16 w-16 text-primary/20" />
                    </div>
                  )}
                </div>
                <div className="p-7">
                  <h3 className="text-lg font-semibold text-dark">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
                  {member.gdc && (
                    <p className="mt-1 text-xs text-muted">GDC: {member.gdc}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 text-center">
            <Link to="/team" className="btn-outline">
              Meet the Full Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-[1540px] px-6 lg:px-12">
          <div className="reveal mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Patient Reviews
            </p>
            <h2 className="font-serif text-3xl text-dark md:text-4xl lg:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              What Our Patients Say
            </h2>
            <div className="mx-auto my-6 h-[3px] w-12 bg-primary" />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} rounded-[20px] border border-border bg-white p-8`}
              >
                <div className="mb-4 flex">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mb-6 text-base italic leading-relaxed text-muted">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">{t.name}</p>
                    <p className="text-xs text-muted">Patient</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 text-center">
            <Link to="/testimonials" className="btn-outline">
              Read All Reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1540px] px-6 lg:px-12">
          <div className="reveal overflow-hidden rounded-[20px] bg-white p-12 text-center shadow-xl md:p-20">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Get In Touch
            </p>
            <h2 className="mx-auto max-w-2xl font-serif text-3xl text-dark md:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              Ready for a Brighter Smile?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted">
              Whether you're a new or returning patient, our team is here to
              provide you with personalised care in a relaxed and friendly
              environment.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
              >
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${SITE.phoneFull}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-8 py-4 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary"
              >
                <Phone className="h-4 w-4" />
                Call Us Now
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4" />
              {SITE.address} · {SITE.hours}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
