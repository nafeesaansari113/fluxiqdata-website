import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Zap, Rocket, PackageCheck, BadgeCheck, Layers } from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedBackground from '../components/AnimatedBackground'
import GradientButton from '../components/GradientButton'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import TechBadge from '../components/TechBadge'
import TestimonialCard from '../components/TestimonialCard'
import ServiceDashboard from '../components/ServiceDashboard'
import TrustBar from '../components/TrustBar'
import ComparisonTable from '../components/ComparisonTable'
import CaseStudyCard from '../components/CaseStudyCard'
import ClientLogoMarquee from '../components/ClientLogoMarquee'
import FAQAccordion from '../components/FAQAccordion'
import useCountUp from '../hooks/useCountUp'
import { services } from '../data/services'
import { dataSolutions } from '../data/dataSolutions'
import { dashboardSamples } from '../data/dashboardSamples'
import { projects } from '../data/projects'
import { techStack } from '../data/techStack'
import { testimonials } from '../data/testimonials'
import { caseStudies } from '../data/caseStudies'
import { faqs } from '../data/faqs'

const whyUs = [
  { icon: Zap, value: 500, suffix: 'K+', label: 'API Calls Delivered', format: (v) => `${Math.round(v)}K+` },
  { icon: BadgeCheck, value: 98, suffix: '%', label: 'Success Rate' },
  { icon: ShieldCheck, value: 100, suffix: '%', label: 'Enterprise Grade Security' },
  { icon: Rocket, value: 48, suffix: 'h', label: 'Avg. Fast Delivery' },
  { icon: PackageCheck, value: 100, suffix: '%', label: 'Sample First Approach' },
  { icon: Layers, value: 10, suffix: 'x', label: 'Scalable Solutions' },
]

function WhyUsStat({ icon: Icon, value, suffix, label, format }) {
  const { ref, value: current } = useCountUp(value)
  return (
    <div ref={ref} className="glass flex flex-col items-center gap-3 rounded-3xl p-8 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-600">
        <Icon size={22} />
      </div>
      <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">
        {format ? format(current) : `${current}${suffix}`}
      </p>
      <p className="text-sm text-slate-600">{label}</p>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <SEO
        title="AI & Data Automation Agency"
        description="FluxIQ Data helps startups and enterprises automate data extraction, AI workflows, web scraping, API integration, and lead generation."
        path="/"
      />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
        <AnimatedBackground variant="hero" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-sky-600"
          >
            AI &amp; Data Automation Agency
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-7 font-display text-4xl font-bold leading-[1.1] text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Transforming Data Into
            <br />
            <span className="text-gradient">Intelligent Business Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            We help startups and enterprises automate data extraction, AI
            workflows, web scraping, API integration, lead generation, and
            intelligent automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <GradientButton to="/contact" icon={ArrowRight}>
              Book Free Consultation
            </GradientButton>
            <GradientButton to="/services" variant="secondary">
              View Services
            </GradientButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs uppercase tracking-widest text-slate-500"
          >
            <span>500K+ API Calls</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
            <span>98% Success Rate</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
            <span>Enterprise Grade Security</span>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="relative px-6 pb-4">
        <TrustBar />
      </section>

      {/* ABOUT PREVIEW */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
            >
              <span className="rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-sky-600">
                Who We Are
              </span>
              <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
                A specialist automation partner, not a generic agency
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                FluxIQ Data designs and builds AI automation, web scraping,
                data extraction, API integration, lead generation, OCR and PDF
                extraction, data cleaning, and business automation systems
                that plug directly into how your team already works.
              </p>
              <div className="mt-8">
                <GradientButton to="/about" variant="secondary" icon={ArrowRight}>
                  More About Us
                </GradientButton>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                'AI Automation', 'Web Scraping', 'Data Extraction', 'API Integration',
                'Lead Generation', 'OCR & PDF', 'Data Cleaning', 'Business Automation',
              ].map((item) => (
                <div
                  key={item}
                  className="glass rounded-2xl px-5 py-6 text-center text-sm font-medium text-slate-900 transition hover:-translate-y-1 hover:border-sky-400/30"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Automation services built for real business outcomes"
            description="From raw web data to production-ready AI workflows, we cover the full pipeline."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => (
              <ServiceCard key={s.title} {...s} index={i} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <GradientButton to="/services" variant="secondary" icon={ArrowRight}>
              View All Services
            </GradientButton>
          </div>
        </div>
      </section>

      {/* DATA INTELLIGENCE SOLUTIONS PREVIEW */}
      <section className="relative py-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Data Intelligence Solutions"
            title="Ongoing intelligence platforms, not just one-off scripts"
            description="From competitor monitoring to government data to marketplace analytics, we build platforms that keep delivering fresh data every day."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dataSolutions.slice(0, 3).map((s) => (
              <div key={s.title} className="glass flex h-full flex-col rounded-3xl p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-600">
                  <s.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{s.tagline}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <GradientButton to="/services" variant="secondary" icon={ArrowRight}>
              Explore All Solutions
            </GradientButton>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="mt-20"
          >
            <p className="mb-6 text-center text-xs text-slate-500">
              Illustrative sample — shows the data format delivered to clients for each platform.
            </p>
            <ServiceDashboard items={dashboardSamples} />
          </motion.div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="relative py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Why It's Different"
            title="FluxIQ Data vs. the typical freelancer or agency"
            description="Sample-first delivery, transparent scope, and direct communication, without the overhead of a bloated agency process."
          />
          <div className="mt-16">
            <ComparisonTable />
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="relative py-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Case Studies"
            title="Real problems, real automation outcomes"
            description="A closer look at how FluxIQ Data engagements translate into measurable results."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((study, i) => (
              <CaseStudyCard key={study.client} study={study} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative py-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Results our clients can measure"
            description="Every engagement is built around speed, accuracy, and dependable delivery."
          />
          <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3">
            {whyUs.map((item) => (
              <WhyUsStat key={item.label} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Projects that put automation into production"
          />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <GradientButton to="/projects" variant="secondary" icon={ArrowRight}>
              View All Projects
            </GradientButton>
          </div>
        </div>
      </section>

      {/* TECH STACK MARQUEE */}
      <section className="relative overflow-hidden py-20">
        <SectionHeading eyebrow="Our Toolkit" title="Technology we build with every day" />
        <div className="relative mt-14 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex animate-marquee">
            {[...techStack, ...techStack].map((t, i) => (
              <TechBadge key={`${t}-${i}`} name={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <section className="relative overflow-hidden py-16">
        <SectionHeading eyebrow="Who We Work With" title="Trusted by teams across industries" />
        <div className="relative mt-14">
          <ClientLogoMarquee />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Testimonials" title="Trusted by teams who need it done right" />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-16">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-28">
        <div className="mx-auto max-w-4xl px-6">
          <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-500/30 blur-3xl" />
            <h2 className="relative font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
              Ready to automate the work slowing your team down?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-600">
              Book a free consultation and get a sample delivery before you commit to anything.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <GradientButton to="/contact" icon={ArrowRight}>
                Book Free Consultation
              </GradientButton>
              <GradientButton to="/projects" variant="secondary">
                See Our Work
              </GradientButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
