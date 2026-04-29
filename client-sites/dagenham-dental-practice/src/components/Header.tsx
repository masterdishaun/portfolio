import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { SITE } from '../lib/constants'

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Appointment Booking', to: '/book' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const transparent = isHome && !scrolled && !open

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? 'bg-transparent'
          : 'bg-white/95 shadow-lg shadow-black/5 backdrop-blur-xl backdrop-saturate-[1.8]'
      } ${scrolled || !isHome ? 'py-3' : 'py-5'}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt={SITE.name}
            className={`h-10 w-auto object-contain transition-all duration-500 ${transparent ? 'brightness-0 invert' : ''}`}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                location.pathname === item.to
                  ? transparent ? 'text-white' : 'text-primary'
                  : transparent ? 'text-white/70 hover:text-white' : 'text-muted hover:text-dark'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${SITE.phoneFull}`}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              transparent ? 'text-white/70 hover:text-white' : 'text-muted hover:text-primary'
            }`}
          >
            <Phone className="h-4 w-4" />
            {SITE.phone}
          </a>
          <Link
            to="/book"
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              transparent
                ? 'bg-white text-primary hover:shadow-lg'
                : 'bg-primary text-white hover:shadow-lg hover:shadow-primary/25'
            }`}
          >
            Book Now
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`rounded-lg p-2 transition-colors lg:hidden ${
            transparent ? 'text-white hover:bg-white/10' : 'text-dark hover:bg-primary-light'
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  location.pathname === item.to
                    ? 'bg-primary-light text-primary'
                    : 'text-muted hover:bg-surface'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={`tel:${SITE.phoneFull}`}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-primary px-6 py-3 text-sm font-semibold text-primary"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Link to="/book" className="btn-primary text-center">
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
