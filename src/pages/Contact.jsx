import { useEffect, useState, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Mail, Globe, Send, CheckCircle2, AlertCircle, MapPin, Clock } from 'lucide-react'
import SEO from '../components/SEO'
import { industryServices } from '../data/industryServices'

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }} className={className}>
      {children}
    </motion.div>
  )
}

const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"

const serviceOptions = [
  'Custom B2B Dataset',
  'Lead Generation Data',
  'Exhibitor / Event Data',
  'CRM Data Enrichment',
  'Supplier Intelligence',
  'Healthcare Data',
  'Insurance Data Enrichment',
  'PE / VC Company Intelligence',
  'AI Training / Structured Business Data',
  ...industryServices.map((service) => service.title),
  'Something else',
]

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '', company_website: '' })
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const availableOptions = form.service && !serviceOptions.includes(form.service) ? [form.service, ...serviceOptions] : serviceOptions

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  useEffect(() => {
    const service = searchParams.get('service')
    const dataset = searchParams.get('dataset')
    const market = searchParams.get('market')
    if (!service && !dataset && !market) return

    setForm((current) => ({
      ...current,
      service: service || current.service,
      message: dataset
        ? `I am interested in ${dataset} data. Please share available fields, sample, timeline, and pricing.`
        : market ? `My target industry or market is ${market}. Please share the available options, sample, timeline, and pricing.` : current.message,
    }))
  }, [searchParams])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatus('sent')
      } else {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network error. Please try again or email us directly.')
      setStatus('error')
    }
  }

  return (
    <>
      <SEO
        title="Contact FluxIQ Data — Book a Free Consultation"
        description="Get in touch with FluxIQ Data to discuss your AI automation, web scraping, or data extraction project. Free consultation, 24h response."
        path="/contact"
      />

      {/* Header */}
      <section className="bg-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow">Get In Touch</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold text-slate-900 sm:text-6xl"
          >
            Let's Talk About<br />
            <span className="text-gradient">Your Automation Project</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-xl text-slate-600"
          >
            Tell us about your challenge. We'll respond within one business day with next steps and a free consultation.
          </motion.p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-5">

            {/* Info column */}
            <Reveal className="lg:col-span-2" delay={0}>
              <div className="flex flex-col gap-5 h-full">
                {/* Contact info card */}
                <div className="card p-8">
                  <h2 className="font-display text-xl font-bold text-slate-900">Contact Information</h2>
                  <p className="mt-2 text-sm text-slate-600">Reach out directly or fill in the form.</p>
                  <div className="mt-7 flex flex-col gap-5">
                    {[
                      { icon: Mail, label: 'Email', value: 'hello@fluxiqdata.com', href: 'mailto:hello@fluxiqdata.com' },
                      { icon: Globe, label: 'Website', value: 'fluxiqdata.com', href: 'https://fluxiqdata.com' },
                      { icon: MapPin, label: 'Location', value: 'Global · Remote-First', href: null },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <div key={label} className="flex items-center gap-4">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50">
                          <Icon size={17} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
                          {href ? (
                            <a href={href} className="text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors">{value}</a>
                          ) : (
                            <p className="text-sm font-medium text-slate-900">{value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Response time card */}
                <div className="card p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                      <Clock size={17} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-slate-900">Response Within 24h</p>
                      <p className="text-xs text-slate-500">We respond to every inquiry, no exceptions.</p>
                    </div>
                  </div>
                </div>

                {/* What to expect */}
                <div className="card p-6 bg-blue-600 border-blue-600 text-white">
                  <h3 className="font-display font-bold">What to Expect</h3>
                  <ul className="mt-4 flex flex-col gap-3">
                    {[
                      '24h response to your inquiry',
                      'Free 30-min discovery call',
                      '48h sample delivery for most projects',
                      'Transparent fixed-price quote',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-blue-100">
                        <CheckCircle2 size={15} className="text-white flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Form column */}
            <Reveal className="lg:col-span-3" delay={0.1}>
              <div className="card p-8">
                {status === 'sent' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                      <CheckCircle2 size={32} className="text-green-600" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">Message Sent!</h3>
                    <p className="mt-3 max-w-sm text-slate-600">
                      Thanks for reaching out. We'll get back to you at{' '}
                      <strong>{form.email}</strong> within one business day.
                    </p>
                    <button
                      onClick={() => {
                        setForm({ name: '', email: '', company: '', service: '', message: '', company_website: '' })
                        setStatus('idle')
                      }}
                      className="mt-8 text-sm font-semibold text-blue-600 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <h2 className="sm:col-span-2 font-display text-xl font-bold text-slate-900">Send Us a Message</h2>

                    {/* Honeypot */}
                    <input type="text" name="company_website" value={form.company_website} onChange={handleChange}
                      tabIndex={-1} autoComplete="off" className="absolute left-[-9999px] h-0 w-0 opacity-0" aria-hidden="true" />

                    {status === 'error' && (
                      <div className="sm:col-span-2 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Full Name *
                      </label>
                      <input id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                        placeholder="Jane Doe" className={inputClass} />
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Email Address *
                      </label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                        placeholder="jane@company.com" className={inputClass} />
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Company
                      </label>
                      <input id="company" name="company" type="text" value={form.company} onChange={handleChange}
                        placeholder="Acme Inc." className={inputClass} />
                    </div>

                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Service Interested In
                      </label>
                      <select id="service" name="service" value={form.service} onChange={handleChange} className={inputClass}>
                        <option value="">Select a service</option>
                        {availableOptions.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Project Details *
                      </label>
                      <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange}
                        placeholder="Tell us what you're looking to automate, what data you need, or what problem you're trying to solve..."
                        className={`${inputClass} resize-none`} />
                    </div>

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn-primary w-full justify-center sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {status === 'sending' ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message <Send size={16} />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

