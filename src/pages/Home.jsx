import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, animate } from 'framer-motion'
import {
  ArrowRight, Bot, Globe, Database, Plug, ScanText, Settings,
  Zap, Shield, Code2, Users, LifeBuoy, CheckCircle2,
  ChevronDown, ChevronUp, Star, Quote, Search,
  Layers, Rocket, Clock, Target
} from 'lucide-react'

/* ─── SEO ─────────────────────────────────────────────────────────────── */
import SEO from '../components/SEO'

/* ─── Animated Counter ───────────────────────────────────────────────────── */
function Counter({ to, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return controls.stop
  }, [inView, to])

  return (
    <span ref={ref} className="stat-number">
      {prefix}{display}{suffix}
    </span>
  )
}

/* ─── Data ────────────────────────────────────────────────────────────── */
const services = [
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'End-to-end AI workflow automation — from GPT-powered agents to document processing and intelligent decision pipelines.',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    icon: Globe,
    title: 'Web Scraping',
    description: 'Scalable, resilient scrapers for any website. Anti-bot bypass, JS rendering with Playwright/Selenium, and scheduled delivery.',
    color: 'bg-violet-50 text-violet-600 border-violet-100',
  },
  {
    icon: Database,
    title: 'Data Extraction',
    description: 'Extract structured data from PDFs, scanned docs, emails, APIs, and databases. Clean, normalize, and deliver ready-to-use datasets.',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  },
  {
    icon: Plug,
    title: 'API Integration',
    description: 'Seamlessly connect your tools — CRMs, ERPs, payment systems, and third-party APIs — with custom middleware and webhook logic.',
    color: 'bg-orange-50 text-orange-600 border-orange-100',
  },
  {
    icon: ScanText,
    title: 'OCR Solutions',
    description: 'Accurate OCR for invoices, contracts, IDs, and forms. AI-powered extraction with structured JSON output and validation.',
    color: 'bg-pink-50 text-pink-600 border-pink-100',
  },
  {
    icon: Settings,
    title: 'Business Automation',
    description: 'Automate repetitive operations — reporting, data entry, notifications, scheduling — saving your team dozens of hours weekly.',
    color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  },
]

const whyUs = [
  { icon: Zap, title: 'Fast Delivery', desc: '48-hour sample delivery for most scraping and extraction tasks. Production pipelines in days, not weeks.' },
  { icon: Shield, title: 'Secure Solutions', desc: 'Enterprise-grade security, NDA-ready, encrypted data transfer, and GDPR-compliant practices by default.' },
  { icon: Code2, title: 'Custom Development', desc: 'Every solution is custom-built for your exact tech stack. No off-the-shelf tools that break at scale.' },
  { icon: Users, title: 'Expert Engineers', desc: 'Senior engineers with deep expertise in Python, ML, cloud infra, and data systems.' },
  { icon: LifeBuoy, title: 'Long-Term Support', desc: 'Ongoing maintenance, monitoring, and priority support plans for production systems.' },
]

const processSteps = [
  { icon: Search, step: '01', title: 'Discovery', desc: 'We deep-dive into your data challenges, goals, and existing tech stack to scope the perfect solution.' },
  { icon: Target, step: '02', title: 'Planning', desc: 'Detailed technical spec, timeline, and milestone plan. You approve before we write a single line of code.' },
  { icon: Code2, step: '03', title: 'Development', desc: 'Agile sprints with weekly updates. Clean, documented code with full version control.' },
  { icon: CheckCircle2, step: '04', title: 'Testing', desc: 'Rigorous QA — edge cases, load testing, accuracy benchmarks, and a free sample delivery.' },
  { icon: Rocket, step: '05', title: 'Deployment', desc: 'Seamless deployment to your infrastructure or our managed cloud. Zero-downtime rollout.' },
  { icon: LifeBuoy, step: '06', title: 'Support', desc: 'Dedicated support channel, monitoring alerts, and priority SLA for production systems.' },
]

const caseStudies = [
  {
    image: '/images/ai-product-research.webp',
    tag: 'E-Commerce',
    title: 'Real-Time Competitor Price Intelligence',
    tech: ['Python', 'Playwright', 'PostgreSQL', 'FastAPI'],
    outcome: '73% reduction in manual research time. $2.4M additional revenue from dynamic pricing.',
  },
  {
    image: '/images/ai-document-automation.webp',
    tag: 'AI Automation',
    title: 'AI Document Processing Pipeline',
    tech: ['OpenAI GPT-4', 'LangChain', 'OCR', 'Docker'],
    outcome: '94% accuracy on invoice extraction. Processing 10,000+ documents per day automatically.',
  },
  {
    image: '/images/ai-crm-pipeline.webp',
    tag: 'Data Engineering',
    title: 'Multi-Source Market Data Pipeline',
    tech: ['FastAPI', 'AWS', 'Selenium', 'PostgreSQL'],
    outcome: 'Consolidated 15 data sources. 40% faster reporting cycle for executive dashboards.',
  },
]

const techStack = [
  { name: 'Python', color: '#3776AB' },
  { name: 'FastAPI', color: '#009688' },
  { name: 'Playwright', color: '#2EAD33' },
  { name: 'Selenium', color: '#43B02A' },
  { name: 'OpenAI', color: '#412991' },
  { name: 'Claude', color: '#CC785C' },
  { name: 'LangChain', color: '#1C3C3C' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'Docker', color: '#2496ED' },
  { name: 'AWS', color: '#FF9900' },
  { name: 'Redis', color: '#DC382D' },
  { name: 'Pandas', color: '#150458' },
]

const testimonials = [
  {
    photo: '/client1.jpg',
    name: 'Marcus Reynolds',
    title: 'CTO',
    company: 'DataNova Inc.',
    review: "FluxIQ Data transformed our data ops. What used to take our team 3 days now runs automatically overnight. Exceptional quality and communication throughout.",
    stars: 5,
  },
  {
    photo: '/client2.jpg',
    name: 'Priya Sharma',
    title: 'Head of Analytics',
    company: 'TerraLogic',
    review: "The AI document processing pipeline they built handles 10,000+ invoices daily with 94% accuracy. We've cut processing costs by 60%. Incredible work.",
    stars: 5,
  },
  {
    photo: '/client3.jpg',
    name: 'James Tanaka',
    title: 'Founder & CEO',
    company: 'MarketEdge',
    review: "FluxIQ Data delivered a competitor intelligence platform that directly informed our pricing strategy. ROI was visible within the first month.",
    stars: 5,
  },
]

const faqs = [
  {
    q: 'How quickly can you deliver a working sample?',
    a: 'For most web scraping and data extraction tasks, we deliver a working sample within 24–48 hours. For complex AI automation pipelines, we typically scope and deliver a proof of concept within 3–5 business days.',
  },
  {
    q: 'What technologies do you use?',
    a: 'Our core stack includes Python, FastAPI, Playwright, Selenium, OpenAI, LangChain, PostgreSQL, Docker, and AWS. We choose the right tool for each job and document everything clearly.',
  },
  {
    q: 'Do you sign NDAs before discussing project details?',
    a: 'Absolutely. We sign NDAs before any detailed discussion. All client data and project information is kept strictly confidential.',
  },
  {
    q: 'What industries do you serve?',
    a: 'We work across e-commerce, fintech, legal, real estate, healthcare, market research, and SaaS. If your industry relies on data, we can help automate it.',
  },
  {
    q: 'Do you offer ongoing maintenance and support?',
    a: 'Yes. We offer monthly support plans with monitoring, updates, and priority response SLAs. Many clients stay with us long-term as their automation needs grow.',
  },
  {
    q: 'How is pricing structured?',
    a: 'We offer fixed-scope project pricing and monthly retainer plans. All quotes are transparent with no hidden fees. We always start with a free consultation.',
  },
]

const stats = [
  { value: 500, suffix: 'K+', label: 'API Calls Delivered' },
  { value: 98, suffix: '%', label: 'Success Rate' },
  { value: 120, suffix: '+', label: 'Projects Completed' },
  { value: 48, suffix: 'h', label: 'Avg. First Delivery' },
]

const clientLogos = [
  'TechVentures', 'DataNova', 'MarketEdge', 'CloudSift',
  'TerraLogic', 'PivotAI', 'Nexus Corp', 'ScaleOps',
]

const dataSources = [
  ['E-commerce', 'Products', 'Prices', 'Reviews'],
  ['LinkedIn', 'Profiles', 'Companies', 'Jobs'],
  ['Events', 'Exhibitors', 'Sponsors', 'Speakers'],
  ['Real Estate', 'Properties', 'Owners', 'Markets'],
  ['Healthcare', 'Clinics', 'Physicians', 'Facilities'],
  ['Supply Chain', 'Suppliers', 'Warehouses', 'Importers'],
]

const dashboardOutcomes = [
  'Track competitor prices',
  'Build verified B2B lead lists',
  'Extract exhibitor data with firmographics',
  'Enrich CRM records',
  'Monitor hiring and market signals',
  'Create AI-ready datasets',
]

function DataDashboardVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-5 shadow-2xl shadow-slate-200">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">Live data engine</span>
      </div>

      <div className="grid gap-4 pt-5 lg:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-3">
          {dataSources.map(([source, a, b, c]) => (
            <div key={source} className="rounded-2xl border border-blue-100 bg-blue-50/60 p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-slate-900">{source}</p>
                <div className="flex gap-2">
                  {[a, b, c].map((item) => (
                    <span key={item} className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500 shadow-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center">
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-200">
            <Database size={26} />
            <span className="mt-1 text-xs font-bold">FluxIQ</span>
          </div>
        </div>

        <div className="space-y-3">
          {dashboardOutcomes.map((outcome) => (
            <div key={outcome} className="flex items-center gap-3 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm">
              <CheckCircle2 size={16} className="shrink-0" />
              {outcome}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          ['300+', 'Firmographic fields'],
          ['48h', 'Sample delivery'],
          ['98%', 'Verified accuracy'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl bg-slate-950 px-4 py-4 text-center">
            <p className="font-display text-2xl font-bold text-white">{value}</p>
            <p className="mt-1 text-[11px] font-medium text-slate-400">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── FAQ Accordion ─────────────────────────────────────────────────────── */
function FAQ({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="divide-y divide-slate-100">
      {items.map((item, i) => (
        <div key={i} className="py-5">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between text-left"
            aria-expanded={open === i}
          >
            <span className="font-display text-base font-600 text-slate-900 font-semibold pr-4">{item.q}</span>
            <span className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all">
              {open === i ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </span>
          </button>
          <AnimateHeight open={open === i}>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
          </AnimateHeight>
        </div>
      ))}
    </div>
  )
}

function AnimateHeight({ open, children }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  )
}

/* ─── Reveal wrapper ─────────────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Main Page ──────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <SEO
        title="FluxIQ Data - Web Scraping, B2B Lead Data & Data Extraction Services"
        description="FluxIQ Data provides web scraping, data extraction, B2B lead generation, exhibitor list scraping, CRM enrichment, firmographic data, AI-ready datasets, and automation pipelines."
        path="/"
      />

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section className="theme-hero relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
        {/* Subtle background grid */}
        <div className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 100%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 w-full">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            {/* Left content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="eyebrow">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500" />
                  AI Automation & Data Solutions
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-8 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
              >
                B2B Data Intelligence
                <br />
                <span className="text-gradient">Built for Sales</span>
                <br />
                Research & AI Teams
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-7 max-w-lg text-lg leading-relaxed text-blue-50"
              >
                Get clean company data, verified decision-maker contacts, exhibitor intelligence, CRM enrichment, and AI-ready datasets delivered in the format your team needs.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Link to="/contact" className="btn-primary">
                  Get Started Free <ArrowRight size={16} />
                </Link>
                <Link to="/projects" className="btn-secondary">
                  View Case Studies
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-12 flex flex-wrap items-center gap-6"
              >
                {[
                  '500K+ API Calls',
                  '98% Success Rate',
                  'NDA Ready',
                  '48h Delivery',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-blue-50">
                    <CheckCircle2 size={15} className="text-white flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </motion.div>

              {/* Client logos */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-10 pt-8 border-t border-slate-100"
              >
                <p className="text-xs font-medium uppercase tracking-widest text-blue-100 mb-5">Trusted By Teams At</p>
                <div className="flex flex-wrap items-center gap-6">
                  {clientLogos.slice(0, 5).map((name) => (
                    <span key={name} className="text-sm font-semibold text-white/70 hover:text-white transition-colors cursor-default">
                      {name}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right dashboard visual */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative"
            >
              <div className="relative mx-auto max-w-xl">
                <img
                  src="/images/ai-data-workspace.webp"
                  alt="AI-generated illustration of a data research and automation workspace"
                  className="w-full drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 left-4 right-4 rounded-lg border border-white/20 bg-white/95 p-4 shadow-2xl">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      ['300+', 'Firmographic fields'],
                      ['48h', 'Sample delivery'],
                      ['98%', 'Verified data'],
                    ].map(([value, label]) => (
                      <div key={label}>
                        <p className="font-display text-2xl font-bold text-blue-600">{value}</p>
                        <p className="text-[11px] font-semibold text-slate-500">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ STATS BAR ═════════════════════════════════════════════════════ */}
      <section className="section bg-white">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Data Engine</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              From scattered sources to clean business data
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              Web scraping, exhibitor extraction, CRM enrichment, and AI-ready datasets delivered in one structured workflow.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <DataDashboardVisual />
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-950 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map(({ value, suffix, label }) => (
              <div key={label} className="text-center">
                <Counter to={value} suffix={suffix} />
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICES ══════════════════════════════════════════════════════ */}
      <section id="services" className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">What We Do</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Services Built for Real<br />Business Outcomes
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              From raw web data to production-ready AI workflows, we cover the full automation pipeline.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.08}>
                <div className="card group h-full p-8">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${service.color}`}>
                    <service.icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex justify-center" delay={0.3}>
            <Link to="/services" className="btn-secondary">
              View All Services <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ══ WHY CHOOSE US ═════════════════════════════════════════════════ */}
      <section className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left: heading + checklist */}
            <Reveal>
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
                Your trusted partner<br />for automation at scale
              </h2>
              <p className="mt-5 text-lg text-slate-600">
                We don't just write scripts — we build reliable, maintainable automation systems that grow with your business.
              </p>
              <div className="mt-10 flex flex-col gap-5">
                {whyUs.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-slate-900">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link to="/contact" className="btn-primary">
                  Start Your Project <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>

            {/* Right: stats grid */}
            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: 120, s: '+', l: 'Projects Delivered', icon: Layers },
                  { n: 98, s: '%', l: 'Client Satisfaction', icon: Star },
                  { n: 48, s: 'h', l: 'Avg. First Delivery', icon: Clock },
                  { n: 15, s: '+', l: 'Industries Served', icon: Globe },
                ].map(({ n, s, l, icon: Icon }) => (
                  <div key={l} className="card p-7 text-center">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                      <Icon size={18} className="text-blue-600" />
                    </div>
                    <Counter to={n} suffix={s} />
                    <p className="mt-2 text-sm text-slate-500">{l}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 card p-7">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {['/client1.jpg', '/client2.jpg', '/client3.jpg'].map((src, i) => (
                      <img key={i} src={src} alt="" className="h-10 w-10 rounded-full border-2 border-white object-cover" />
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600"><strong className="text-slate-900">4.9/5</strong> from 80+ client reviews</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ PROCESS ═══════════════════════════════════════════════════════ */}
      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Our Process</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              From Discovery to Deployment
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              A transparent, milestone-driven process that keeps you in control at every step.
            </p>
          </Reveal>

          <div className="mt-16 relative">
            {/* Connector line */}
            <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-blue-200 via-blue-100 to-transparent hidden md:block" style={{ left: 'calc(50% - 0.5px)', top: '2rem', bottom: '2rem' }} />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.07}>
                  <div className="process-step card group p-7">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="process-dot">
                        <step.icon size={20} />
                      </div>
                      <span className="font-display text-4xl font-extrabold text-slate-100 group-hover:text-blue-50 transition-colors">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CASE STUDIES ══════════════════════════════════════════════════ */}
      <section className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Case Studies</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Real Problems.<br />Measurable Outcomes.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              A closer look at how FluxIQ Data engagements translate into measurable business results.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {caseStudies.map((study, i) => (
              <Reveal key={study.title} delay={i * 0.1}>
                <div className="card group overflow-hidden">
                  <div className="relative overflow-hidden h-52">
                    <img
                      src={study.image}
                      alt={`AI-generated illustration: ${study.title}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                      {study.tag}
                    </span>
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-lg font-bold text-slate-900">{study.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {study.tech.map((t) => (
                        <span key={t} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 rounded-xl bg-blue-50 border border-blue-100 p-4">
                      <p className="text-sm font-medium text-blue-800">{study.outcome}</p>
                    </div>
                    <Link
                      to="/projects"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5"
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TECH STACK ════════════════════════════════════════════════════ */}
      <section className="section bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Technology Stack</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Built With Best-in-Class Tools
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              Enterprise-proven technologies that power every solution we build.
            </p>
          </Reveal>

          <div className="mt-14 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex animate-marquee">
              {[...techStack, ...techStack].map((tech, i) => (
                <div key={i} className="tech-badge flex-shrink-0">
                  <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: tech.color }} />
                  {tech.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══════════════════════════════════════════════════ */}
      <section className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Testimonials</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Trusted By Teams<br />Who Need It Done Right
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className="card h-full p-8">
                  <Quote size={32} className="text-blue-100 mb-4" />
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.stars)].map((_, j) => (
                      <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 leading-relaxed text-sm">"{t.review}"</p>
                  <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <img
                      src={t.photo}
                      alt={t.name}
                      className="h-11 w-11 rounded-full object-cover border-2 border-slate-100"
                    />
                    <div>
                      <p className="font-display font-bold text-slate-900 text-sm">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.title}, {t.company}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ ═══════════════════════════════════════════════════════════ */}
      <section className="section bg-white">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Frequently Asked<br />Questions
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              Everything you need to know before we start working together.
            </p>
          </Reveal>

          <Reveal className="mt-12" delay={0.1}>
            <FAQ items={faqs} />
          </Reveal>

          <Reveal className="mt-10 text-center" delay={0.2}>
            <p className="text-slate-600 text-sm">
              Still have questions?{' '}
              <Link to="/contact" className="font-semibold text-blue-600 hover:underline">
                Talk to our team →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ══ CONTACT CTA ═══════════════════════════════════════════════════ */}
      <section className="section bg-white">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-10 py-20 text-center md:px-20">
              {/* Subtle pattern overlay */}
              <div className="pointer-events-none absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-white opacity-5 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-400 opacity-20 blur-3xl" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  Free Consultation
                </span>
                <h2 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
                  Let's Build Your Next<br />AI Solution
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-lg text-blue-100">
                  Tell us about your data challenge. Get a free consultation and sample delivery before you commit to anything.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 shadow-lg"
                  >
                    Schedule a Free Consultation <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    View Our Work
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
