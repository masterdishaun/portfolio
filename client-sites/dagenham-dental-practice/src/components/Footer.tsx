import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import { SITE } from '../lib/constants'

export default function Footer() {
  return (
    <footer className="bg-dark text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src="/logo-footer.png"
              alt={SITE.name}
              className="mb-6 h-12 w-auto brightness-0 invert"
            />
            <p className="text-sm leading-relaxed">
              {SITE.heritage}. Providing quality NHS and private dental care
              with compassion, precision and professionalism.
            </p>
            <div className="mt-6">
              <img
                src="/bda-good-practice.png"
                alt="BDA Good Practice Member"
                className="h-16 w-auto"
              />
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Our Treatments', to: '/treatments' },
                { label: 'Meet the Team', to: '/team' },
                { label: 'Testimonials', to: '/testimonials' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Book Appointment', to: '/book' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${SITE.phoneFull}`}
                className="flex items-start gap-3 text-sm transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {SITE.phone}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-3 text-sm transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {SITE.email}
              </a>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {SITE.address}
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {SITE.hours}
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Accreditations
            </h4>
            <p className="mb-4 text-sm leading-relaxed">
              All clinical members of the Dagenham Dental team are registered
              with the General Dental Council.
            </p>
            <a
              href="https://www.gdc-uk.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-white"
            >
              Visit GDC <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-white/40 md:flex-row lg:px-12">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>
            Website by{' '}
            <a
              href="https://dishauncodjoe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 transition-colors hover:text-white"
            >
              Dishaun Codjoe
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
