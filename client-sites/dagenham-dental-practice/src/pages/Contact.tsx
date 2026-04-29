import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, ArrowRight, Car, FileText, Send, CheckCircle } from 'lucide-react'
import { SITE } from '../lib/constants'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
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
              Contact Us
            </p>
            <h1 className="font-serif text-4xl leading-tight text-dark md:text-5xl">
              Contact <span className="text-primary">Us</span>
            </h1>
            <div className="mx-auto my-6 line-accent" />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pt-8 pb-0">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal overflow-hidden rounded-[20px] border border-border shadow-lg">
            <iframe
              title="Dagenham Dental Practice Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.5!2d0.1556!3d51.5445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8b0e7c0000001%3A0x1234567890!2s221+Heathway%2C+Dagenham+RM9+6AE!5e0!3m2!1sen!2suk!4v1700000000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Contact Info — 3 columns */}
      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal grid gap-6 text-center md:grid-cols-3">
            <div className="rounded-[20px] border border-border bg-white p-8">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <p className="text-base font-semibold text-dark">Dagenham Dental Practice</p>
              <p className="mt-1 text-sm text-muted">{SITE.address}</p>
            </div>
            <div className="rounded-[20px] border border-border bg-white p-8">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <p className="text-base font-semibold text-dark">Opening Times</p>
              <p className="mt-1 text-sm text-muted">Monday to Friday – 9am to 5:30pm</p>
            </div>
            <div className="rounded-[20px] border border-border bg-white p-8">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <p className="text-base font-semibold text-dark">Call us: {SITE.phone}</p>
              <p className="mt-1 text-sm text-muted">{SITE.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-surface py-28 md:py-40">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div className="reveal">
            <div className="rounded-[20px] border border-border bg-white p-8 shadow-sm md:p-12">
              <h2 className="mb-2 font-serif text-2xl text-dark md:text-3xl">
                Send Us a Message
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-muted">
                Have a question or need more information? Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {status === 'sent' ? (
                <div className="flex flex-col items-center gap-4 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark">Message Sent!</h3>
                  <p className="max-w-sm text-sm text-muted">
                    Thank you for getting in touch. We'll respond as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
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
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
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
                      <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                        placeholder="020 8592 0822"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Subject *
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Enquiry</option>
                        <option value="appointment">Appointment Query</option>
                        <option value="treatment">Treatment Information</option>
                        <option value="feedback">Feedback</option>
                        <option value="complaint">Complaint</option>
                        <option value="foi">Freedom of Information Request</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-dark outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-xl disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Complaints, FOI & Parking */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="reveal space-y-6">
            <div className="flex items-start gap-3 rounded-[20px] border border-border bg-white p-6">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted">
                It is our aim to always have satisfied patients and to meet your
                expectations of care and service. However, if you are not
                satisfied with the care you have been provided, please view our
                complaints procedure{' '}
                <a
                  href="/complaints-procedure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary-dark"
                >
                  here
                </a>.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-[20px] border border-border bg-white p-6">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted">
                If you would like to make a freedom of information request,
                please contact the practice or view our policy{' '}
                <a
                  href="/complaints-procedure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary-dark"
                >
                  here
                </a>.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-[20px] border border-accent/30 bg-accent-light p-6">
              <Car className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <p className="text-sm leading-relaxed text-muted">
                Please be aware that if you are attending via car, there are
                limited car park spaces available to our patients during
                appointment time only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-28 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <div className="reveal">
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Ready to Book?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              New and existing patients welcome. Book your appointment or give
              us a call.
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
