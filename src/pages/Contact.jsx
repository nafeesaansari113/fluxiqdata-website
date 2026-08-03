import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Globe, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedBackground from '../components/AnimatedBackground'
import GlassCard from '../components/GlassCard'
import GradientButton from '../components/GradientButton'

const contactDetails = [
  { icon: Mail, label: 'Email', value: 'gribblerebecca006@gmail.com', href: 'mailto:gribblerebecca006@gmail.com' },
  { icon: Globe, label: 'Website', value: 'fluxiqdata.com', href: 'https://fluxiqdata.com' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '', company_website: '' })
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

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
        setErrorMsg(data.error || 'Something went wrong sending your message.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Something went wrong sending your message.')
      setStatus('error')
    }
  }

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with FluxIQ Data for AI automation, web scraping, and data extraction projects. Book a free consultation today."
        path="/contact"
      />

      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-sky-600"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl"
          >
            Let&apos;s talk about your <span className="text-gradient">automation project</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Tell us a bit about what you need, and we&apos;ll get back to you
            with next steps, usually within one business day.
          </motion.p>
        </div>
      </section>

      <section className="relative pb-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <GlassCard hover={false} className="h-full">
              <h3 className="font-display text-xl font-semibold text-slate-900">Contact Information</h3>
              <p className="mt-2 text-sm text-slate-600">
                Reach out directly, or use the form and we&apos;ll respond by email.
              </p>
              <ul className="mt-8 space-y-6">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-600">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-500">{label}</p>
                      <a href={href} className="text-sm font-medium text-slate-900 hover:text-sky-600">
                        {value}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-900/[0.03] p-5">
                <p className="text-sm font-medium text-slate-900">FluxIQ Data</p>
                <p className="mt-1 text-sm text-slate-600">
                  AI &amp; Data Automation Agency serving startups and
                  enterprises across the US, UK, and beyond.
                </p>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <GlassCard hover={false}>
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="text-sky-400" size={48} />
                  <h3 className="mt-5 font-display text-xl font-semibold text-slate-900">
                    Message sent
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-600">
                    Thanks for reaching out. We&apos;ll get back to you at{' '}
                    {form.email || 'your email'} shortly.
                  </p>
                  <button
                    onClick={() => {
                      setForm({ name: '', email: '', service: '', message: '', company_website: '' })
                      setStatus('idle')
                    }}
                    className="mt-6 text-sm font-semibold text-sky-600 hover:text-sky-700"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Honeypot: hidden from real users via CSS, bots that auto-fill trip this */}
                  <input
                    type="text"
                    name="company_website"
                    value={form.company_website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute left-[-9999px] h-0 w-0 opacity-0"
                    aria-hidden="true"
                  />
                  {status === 'error' && (
                    <div className="sm:col-span-2 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-700">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      <span>{errorMsg} You can also email us directly at gribblerebecca006@gmail.com.</span>
                    </div>
                  )}
                  <div className="sm:col-span-1">
                    <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-widest text-slate-600">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-slate-200 bg-slate-900/[0.03] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none transition focus:border-sky-400/50 focus:bg-slate-900/[0.05]"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-widest text-slate-600">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-900/[0.03] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none transition focus:border-sky-400/50 focus:bg-slate-900/[0.05]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="service" className="mb-2 block text-xs font-medium uppercase tracking-widest text-slate-600">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-900/[0.03] px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400/50 focus:bg-slate-900/[0.05]"
                    >
                      <option value="" className="bg-white">Select a service</option>
                      <option className="bg-white">AI Automation</option>
                      <option className="bg-white">Web Scraping</option>
                      <option className="bg-white">Data Extraction</option>
                      <option className="bg-white">Lead Generation</option>
                      <option className="bg-white">API Integration</option>
                      <option className="bg-white">Data Cleaning</option>
                      <option className="bg-white">OCR & PDF Processing</option>
                      <option className="bg-white">Python / n8n Automation</option>
                      <option className="bg-white">Something else</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-widest text-slate-600">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what you're looking to automate..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-900/[0.03] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none transition focus:border-sky-400/50 focus:bg-slate-900/[0.05]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <GradientButton
                      type="submit"
                      icon={Send}
                      className="w-full sm:w-auto"
                      onClick={undefined}
                    >
                      {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </GradientButton>
                  </div>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </>
  )
}
