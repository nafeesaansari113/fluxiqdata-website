import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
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

const projects = [
  {
    image: '/case-ecommerce.jpg',
    tag: 'E-Commerce',
    title: 'Real-Time Competitor Price Intelligence Platform',
    client: 'DataNova Inc.',
    tech: ['Python', 'Playwright', 'PostgreSQL', 'FastAPI', 'Docker'],
    outcome: '73% reduction in manual research time. $2.4M additional revenue from dynamic pricing strategy in Q1.',
    duration: '6 weeks',
  },
  {
    image: '/case-automation.jpg',
    tag: 'AI Automation',
    title: 'AI-Powered Invoice Processing Pipeline',
    client: 'TerraLogic',
    tech: ['OpenAI GPT-4', 'LangChain', 'OCR', 'Docker', 'AWS'],
    outcome: '94% extraction accuracy. 10,000+ invoices processed daily. 60% reduction in AP processing costs.',
    duration: '4 weeks',
  },
  {
    image: '/case-pipeline.jpg',
    tag: 'Data Engineering',
    title: 'Multi-Source Market Intelligence Pipeline',
    client: 'MarketEdge',
    tech: ['FastAPI', 'AWS', 'Selenium', 'PostgreSQL', 'Redis'],
    outcome: 'Consolidated 15 disparate data sources. 40% faster reporting cycle. Real-time executive dashboards.',
    duration: '8 weeks',
  },
]

export default function Projects() {
  return (
    <>
      <SEO
        title="Case Studies — FluxIQ Data | AI & Data Automation Projects"
        description="See how FluxIQ Data has helped businesses automate data workflows, build AI pipelines, and drive measurable revenue outcomes."
        path="/projects"
      />

      {/* Header */}
      <section className="bg-white pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <span className="eyebrow">Case Studies</span>
            <h1 className="mt-6 font-display text-5xl font-bold text-slate-900 sm:text-6xl">
              Real Problems.<br />
              <span className="text-gradient">Measurable Outcomes.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-xl text-slate-600">
              A closer look at how FluxIQ Data engagements translate into measurable business results for our clients.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-12">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={0.05}>
                <div className="card overflow-hidden">
                  <div className="grid items-stretch lg:grid-cols-5">
                    <div className="relative overflow-hidden lg:col-span-2">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-72 w-full object-cover lg:h-full transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                      <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                        {project.tag}
                      </span>
                    </div>
                    <div className="flex flex-col justify-center p-8 lg:col-span-3 lg:p-12">
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{project.client}</p>
                      <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">{project.title}</h2>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-500 mb-2">Business Outcome</p>
                        <p className="text-sm font-medium text-blue-900">{project.outcome}</p>
                      </div>
                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-sm text-slate-400">
                          Delivered in <strong className="text-slate-700">{project.duration}</strong>
                        </span>
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5"
                        >
                          Start Similar Project <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-bg-soft">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Start your project
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              Book a free consultation. We'll scope your challenge and deliver a sample in 48 hours.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Book Free Consultation <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn-secondary">
                View All Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
