import { useMemo, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Database, FileSpreadsheet, Search } from 'lucide-react'
import SEO from '../components/SEO'
import { eventDatasets, getIndustryService, industryServices } from '../data/industryServices'

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }} className={className}>
      {children}
    </motion.div>
  )
}

function contactLink(service, dataset) {
  const params = new URLSearchParams({ service: service.title })
  if (dataset) params.set('dataset', dataset)
  return `/contact?${params.toString()}`
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getIndustryService(slug)
  const related = useMemo(() => industryServices.filter((item) => item.category === service?.category && item.slug !== service.slug).slice(0, 3), [service])

  if (!service) return <Navigate to="/services" replace />

  const Icon = service.icon

  return (
    <>
      <SEO
        title={`${service.title} - FluxIQ Data`}
        description={service.summary}
        path={`/services/${service.slug}`}
      />

      <section className="bg-white pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600">
            <ArrowLeft size={16} /> Back to services
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <Reveal>
              <span className="eyebrow">{service.category}</span>
              <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-6xl">
                {service.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{service.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">Priority {service.rating}</span>
                <span className="rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">Budget {service.budget}</span>
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link to={contactLink(service)} className="btn-primary">
                  Request This Data <ArrowRight size={16} />
                </Link>
                {service.eventPage && (
                  <a href="#events" className="btn-secondary">
                    View Event List
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Icon size={26} />
                </div>
                <h2 className="mt-6 font-display text-xl font-bold text-slate-900">What data we provide</h2>
                <div className="mt-5 grid gap-3">
                  {service.needs.map((need) => (
                    <div key={need} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                      <CheckCircle2 size={16} className="text-blue-600" />
                      {need}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Dataset Examples</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900">Popular data requests</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.datasets.map((dataset, i) => (
              <Reveal key={dataset} delay={i * 0.04}>
                <div className="card h-full p-6">
                  <Database size={20} className="text-blue-600" />
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{dataset}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">Clean, structured records delivered as CSV, Excel, Google Sheets, CRM import, API, or custom database.</p>
                  <Link to={contactLink(service, dataset)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5">
                    Request Dataset <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {service.eventPage && (
        <section id="events" className="section bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <Reveal className="text-center">
              <span className="eyebrow">Event & Exhibitor Lists</span>
              <h2 className="mt-5 font-display text-4xl font-bold text-slate-900">Request data from popular events</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
                Choose an event and we can build exhibitor, sponsor, company profile, website, and contact-enriched datasets.
              </p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {eventDatasets.map((event, i) => (
                <Reveal key={event.name} delay={i * 0.02}>
                  <div className="card p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-blue-500">{event.category}</p>
                        <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{event.name}</h3>
                      </div>
                      <Search size={18} className="text-slate-300" />
                    </div>
                    <ul className="mt-5 grid gap-2 text-sm text-slate-600">
                      {['Exhibitors', 'Sponsors', 'Company profiles', 'Decision makers'].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link to={contactLink(service, event.name)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">
                      Request Exhibitor Data <ArrowRight size={14} />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="card p-8">
              <FileSpreadsheet size={24} className="text-blue-600" />
              <h2 className="mt-5 font-display text-2xl font-bold text-slate-900">Use cases and delivery</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.useCases.map((useCase) => (
                  <div key={useCase} className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium text-slate-700">{useCase}</div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-slate-600">
                Every dataset is deduplicated, structured, validated, and delivered in your preferred format. We can also enrich records with industry, location, employee count, websites, contacts, and custom fields.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card h-full bg-blue-600 p-8 text-white">
              <h2 className="font-display text-2xl font-bold">Need this data?</h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100">
                Tell us the industry, fields, location, volume, and delivery format. We will confirm sources, sample availability, and timeline.
              </p>
              <Link to={contactLink(service)} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
                Request Custom Data <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-bg-soft">
          <div className="mx-auto max-w-7xl px-6">
            <Reveal>
              <h2 className="font-display text-3xl font-bold text-slate-900">Related services</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} to={`/services/${item.slug}`} className="card block p-6 transition hover:-translate-y-1 hover:shadow-xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{item.category}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
