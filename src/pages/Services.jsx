import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Bot, Globe, Database, Plug, ScanText, Settings, BarChart3, Users, FileSearch, Workflow, CloudCog, Cpu } from 'lucide-react'
import SEO from '../components/SEO'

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

const services = [
  {
    icon: Bot,
    title: 'AI Automation',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    description: 'End-to-end AI workflow automation powered by GPT-4, Claude, and LangChain. We build autonomous agents, document processing pipelines, and intelligent decision engines.',
    features: ['GPT-4 & Claude integration', 'Autonomous AI agents', 'Document intelligence', 'Workflow orchestration'],
  },
  {
    icon: Globe,
    title: 'Web Scraping',
    color: 'bg-violet-50 text-violet-600 border-violet-100',
    description: 'Scalable, resilient scrapers with anti-bot bypass, JS rendering, and scheduled delivery. We handle Cloudflare, CAPTCHAs, and dynamic SPAs.',
    features: ['Playwright & Selenium', 'Anti-bot bypass', 'Scheduled pipelines', 'Proxy rotation'],
  },
  {
    icon: Database,
    title: 'Data Extraction',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    description: 'Extract structured data from PDFs, scanned docs, emails, APIs, and legacy databases. Clean, normalize, and deliver ready-to-use datasets in any format.',
    features: ['PDF & email parsing', 'Data normalization', 'Multi-source merging', 'Custom output formats'],
  },
  {
    icon: Plug,
    title: 'API Integration',
    color: 'bg-orange-50 text-orange-600 border-orange-100',
    description: 'Connect your tools seamlessly — CRMs, ERPs, payment gateways, SaaS platforms, and third-party APIs — with custom middleware and webhook infrastructure.',
    features: ['REST & GraphQL APIs', 'Webhook systems', 'OAuth & auth flows', 'Error handling & retry'],
  },
  {
    icon: ScanText,
    title: 'OCR Solutions',
    color: 'bg-pink-50 text-pink-600 border-pink-100',
    description: 'AI-powered OCR for invoices, contracts, IDs, forms, and receipts. Structured JSON output with field validation and confidence scoring.',
    features: ['Invoice & receipt OCR', 'Handwriting recognition', 'Table extraction', 'Structured JSON output'],
  },
  {
    icon: Settings,
    title: 'Business Automation',
    color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    description: 'Automate repetitive operations — reporting, data entry, notifications, scheduling — saving your team dozens of hours every week.',
    features: ['Workflow automation', 'Report generation', 'Notification systems', 'Scheduled tasks'],
  },
  {
    icon: BarChart3,
    title: 'Market Intelligence',
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    description: 'Continuous monitoring of competitor pricing, listings, and market trends. Real-time dashboards with alerts and weekly intelligence reports.',
    features: ['Price monitoring', 'Competitor tracking', 'Trend analysis', 'Automated alerts'],
  },
  {
    icon: Users,
    title: 'Lead Generation',
    color: 'bg-rose-50 text-rose-600 border-rose-100',
    description: 'Targeted B2B lead scraping, enrichment, and CRM import pipelines. Find decision-makers with verified contact data at scale.',
    features: ['LinkedIn & directory scraping', 'Email verification', 'CRM import', 'Custom targeting'],
  },
  {
    icon: CloudCog,
    title: 'Cloud Infrastructure',
    color: 'bg-sky-50 text-sky-600 border-sky-100',
    description: 'Managed deployment of your automation pipelines on AWS, GCP, or your own servers. Monitoring, alerting, and 99.9% uptime SLAs.',
    features: ['AWS deployment', 'Docker & Kubernetes', 'Monitoring & alerts', 'Managed uptime SLA'],
  },
]

const solutions = [
  { icon: FileSearch, title: 'E-Commerce Intelligence', desc: 'Product, pricing, and inventory data from any marketplace — Amazon, eBay, Shopify, and beyond.' },
  { icon: Workflow, title: 'Document Processing', desc: 'AI-powered extraction from contracts, invoices, legal docs, and government forms at any volume.' },
  { icon: Cpu, title: 'Real-Time Data Pipelines', desc: 'Continuous data feeds from multiple sources, normalized and delivered to your warehouse or dashboard.' },
]

export default function Services() {
  return (
    <>
      <SEO
        title="Services — FluxIQ Data | AI Automation & Data Solutions"
        description="Explore FluxIQ Data's full range of services: AI automation, web scraping, data extraction, API integration, OCR, and business automation."
        path="/services"
      />

      {/* Header */}
      <section className="bg-white pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <span className="eyebrow">Our Services</span>
            <h1 className="mt-6 font-display text-5xl font-bold text-slate-900 sm:text-6xl">
              Everything Your Business Needs<br />
              <span className="text-gradient">to Automate & Scale</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-xl text-slate-600">
              From intelligent data pipelines to full AI automation — we cover the complete stack so you can focus on what matters.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.06}>
                <div className="card group h-full p-8">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${service.color}`}>
                    <service.icon size={22} />
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-slate-900">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  <ul className="mt-5 flex flex-col gap-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5">
                    Get Started <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions section */}
      <section id="solutions" className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Data Intelligence Solutions</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Ongoing Intelligence Platforms
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              Not one-off scripts — production platforms that keep delivering fresh, structured data every day.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="card p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                    <s.icon size={24} className="text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              Book a free consultation. We'll scope your project and deliver a sample in 48 hours.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Book Free Consultation <ArrowRight size={16} />
              </Link>
              <Link to="/projects" className="btn-secondary">
                View Case Studies
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
