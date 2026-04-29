import { useState } from 'react'
import { Phone, Mail, Clock, CheckCircle, AlertCircle, PenLine, Car, Send } from 'lucide-react'
import { SITE } from '../lib/constants'

export default function Booking() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', patientType: 'existing', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-light via-white to-white pt-44 pb-28 md:pt-52 md:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Appointment Booking
            </p>
            <h1 className="font-serif text-4xl leading-tight text-dark md:text-5xl">
              Appointment <span className="text-primary">Booking</span>
            </h1>
            <div className="mx-auto my-6 line-accent" />
            <p className="text-lg leading-relaxed text-muted">
              Dental appointments can be booked in a variety of ways. When
              contacting us be sure to give us:
            </p>
          </div>
        </div>
      </section>

      {/* Booking Methods */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* What to provide */}
            <div className="reveal">
              <h2 className="mb-8 font-serif text-2xl text-dark md:text-3xl">
                Information We Need
              </h2>
              <div className="space-y-4">
                {[
                  'Your name',
                  'Whether you are an existing or new patient',
                  'The nature of your contact',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-[20px] border border-border bg-white p-6">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-base text-dark">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact methods */}
            <div className="reveal reveal-delay-2">
              <h2 className="mb-8 font-serif text-2xl text-dark md:text-3xl">
                How to Reach Us
              </h2>
              <div className="space-y-4">
                <a
                  href={`tel:${SITE.phoneFull}`}
                  className="flex items-start gap-4 rounded-[20px] border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Call Us
                    </p>
                    <p className="mt-1 text-lg font-semibold text-dark">
                      {SITE.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE.appointmentsEmail}`}
                  className="flex items-start gap-4 rounded-[20px] border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Email Us
                    </p>
                    <p className="mt-1 text-base font-semibold text-dark">
                      {SITE.appointmentsEmail}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-[20px] border border-border bg-white p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                    <PenLine className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Write to Us
                    </p>
                    <p className="mt-1 text-base font-semibold text-dark">
                      {SITE.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div className="reveal">
            <div className="rounded-[20px] border border-border bg-white p-8 shadow-sm md:p-12">
              <h2 className="mb-2 font-serif text-2xl text-dark md:text-3xl">
                Request an Appointment
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-muted">
                Fill out the form below and we'll get back to you to confirm your appointment.
              </p>

              {status === 'sent' ? (
                <div className="flex flex-col items-center gap-4 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark">Request Sent!</h3>
                  <p className="max-w-sm text-sm text-muted">
                    Thank you. We'll contact you shortly to confirm your appointment.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                        placeholder="020 8592 0822"
                      />
                    </div>
                    <div>
                      <label htmlFor="patientType" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Patient Type *
                      </label>
                      <select
                        id="patientType"
                        name="patientType"
                        required
                        value={form.patientType}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                      >
                        <option value="existing">Existing Patient</option>
                        <option value="new">New Patient</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      Additional Information
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                      placeholder="Tell us about the nature of your visit..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-xl disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Request Appointment'}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal grid gap-6 md:grid-cols-3">
            <div className="rounded-[20px] border border-border bg-white p-7">
              <div className="flex items-start gap-3 text-sm">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-dark">Opening Hours</p>
                  <p className="mt-1 text-muted">Monday – Friday</p>
                  <p className="text-muted">9:00am – 5:30pm</p>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-border bg-white p-7">
              <div className="flex items-start gap-3 text-sm">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-dark">Parking</p>
                  <p className="mt-1 text-muted">
                    Limited car park spaces are available to our patients during
                    appointment time only.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-accent/30 bg-accent-light p-7">
              <div className="flex items-start gap-3 text-sm">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold text-dark">Cancellation Policy</p>
                  <p className="mt-1 text-muted">
                    If you fail to attend your appointment or cancel within 24
                    hours on 2 or more occasions (one occasion for new patients),
                    it is at the dentist's discretion as to whether you will be
                    seen again.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
