import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Database, Filter, Search } from 'lucide-react'
import SEO from '../components/SEO'
import { industryServices } from '../data/industryServices'
import { seoKeywords, serviceTaxonomy } from '../data/serviceTaxonomy'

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

const categories = ['All', ...Array.from(new Set(industryServices.map((service) => service.category)))]

function contactLink(service) {
  return `/contact?service=${encodeURIComponent(service.title)}`
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filteredServices = useMemo(() => {
    return industryServices.filter((service) => {
      const matchesCategory = activeCategory === 'All' || service.category === activeCategory
      const haystack = `${service.title} ${service.summary} ${service.needs.join(' ')} ${service.datasets.join(' ')}`.toLowerCase()
      return matchesCategory && haystack.includes(query.toLowerCase())
    })
  }, [activeCategory, query])

  return (
    <>
      <SEO
        title="B2B Data Services - FluxIQ Data"
        description="Web scraping, data extraction, B2B lead generation, exhibitor list scraping, CRM enrichment, firmographic enrichment, market intelligence, and AI-ready datasets."
        path="/services"
      />

      <section className="bg-white pt-32 pb-16">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <span className="eyebrow">B2B Data Solutions</span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight text-slate-900 sm:text-6xl">
              Custom business datasets<br />
              <span className="text-gradient">for teams that need clean data</span>
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-xl leading-relaxed text-slate-600">
              We build verified company databases, decision-maker contact lists, market intelligence datasets, and custom prospect lists for sales, research, procurement, insurance, and AI teams.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact?service=Custom%20B2B%20Dataset" className="btn-primary">
                Request a Custom Dataset <ArrowRight size={16} />
              </Link>
              <a href="#industries" className="btn-secondary">
                View Industry Solutions
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="industries" className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Industries</span>
              <h2 className="mt-5 font-display text-4xl font-bold text-slate-900">Choose a data solution</h2>
              <p className="mt-4 max-w-2xl text-slate-600">
                Open any service to see dataset examples, use cases, and a request flow that sends visitors to the contact page.
              </p>
            </div>
            <div className="relative w-full lg:w-80">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search datasets"
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </Reveal>

          <Reveal className="mt-8 flex flex-wrap gap-2">
            <Filter size={18} className="mt-2 text-slate-400" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === category
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.slug} delay={index * 0.03}>
                  <div className="card group flex h-full flex-col overflow-hidden p-7 transition hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                        <Icon size={22} />
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-blue-600">{service.rating}</p>
                        <p className="text-[11px] uppercase tracking-wide text-slate-400">{service.budget}</p>
                      </div>
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-400">{service.category}</p>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.needs.slice(0, 3).map((need) => (
                        <span key={need} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{need}</span>
                      ))}
                    </div>
                    <div className="mt-auto flex gap-3 pt-7">
                      <Link to={`/services/${service.slug}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-600">
                        View
                      </Link>
                      <Link to={contactLink(service)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">
                        Request
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Complete Service Catalog</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Web scraping, lead data, enrichment, automation, and AI datasets
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
              Choose a specific data service, or ask us to combine collection, cleaning, enrichment, and delivery into one complete workflow.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {serviceTaxonomy.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.04}>
                <div className="card h-full p-7">
                  <h3 className="font-display text-xl font-bold text-slate-900">{group.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{group.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.services.map((item) => (
                      <Link
                        key={item}
                        to={`/contact?service=${encodeURIComponent(item)}`}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">SEO focus keywords</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {seoKeywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                  {keyword}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="card grid gap-8 bg-blue-600 p-8 text-white lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div>
              <Database size={28} />
              <h2 className="mt-5 font-display text-3xl font-bold">Delivery formats</h2>
              <p className="mt-4 text-blue-100">
                Every dataset is cleaned, deduplicated, enriched, and delivered in the format your team already uses.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {['CSV', 'Excel', 'Google Sheets', 'Airtable', 'CRM Import', 'API'].map((format) => (
                <div key={format} className="rounded-xl bg-white/10 px-4 py-4 text-center text-sm font-semibold text-white">{format}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
