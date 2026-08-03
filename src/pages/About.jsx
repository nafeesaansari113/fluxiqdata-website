import { motion } from 'framer-motion'
import { Target, Eye, HeartHandshake, ArrowRight, Mail } from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedBackground from '../components/AnimatedBackground'
import SectionHeading from '../components/SectionHeading'
import GradientButton from '../components/GradientButton'
import GlassCard from '../components/GlassCard'

const focusAreas = [
  'AI Automation', 'Web Scraping', 'Data Extraction', 'API Integration',
  'Lead Generation', 'OCR & PDF Extraction', 'Data Cleaning', 'Business Automation',
]

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To make advanced data and AI automation accessible to every business, regardless of size, by turning complex pipelines into simple, dependable systems.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'A future where every business decision is powered by clean, real-time data and intelligent automation running quietly in the background.',
  },
  {
    icon: HeartHandshake,
    title: 'How We Work',
    description:
      'Sample-first delivery, transparent communication, and scalable architecture from day one, so what we build keeps working as you grow.',
  },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="FluxIQ Data is a specialist AI and data automation company helping startups and enterprises build intelligent, scalable systems."
        path="/about"
      />

      <section className="relative overflow-hidden pt-40 pb-20">
        <AnimatedBackground />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-sky-600"
          >
            About FluxIQ Data
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl"
          >
            We build the automation layer behind
            <span className="text-gradient"> intelligent businesses</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            FluxIQ Data is a specialist company in AI automation, web scraping,
            data extraction, API integration, lead generation, OCR &amp; PDF
            extraction, data cleaning, and business automation. We work with
            startups and enterprises to turn scattered, manual data work into
            reliable, scalable systems.
          </motion.p>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="What We Specialize In"
            title="One team, the full data-to-decision pipeline"
            description="Every service is designed to work together, so your data moves cleanly from source to system."
          />
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {focusAreas.map((area, i) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-2xl px-4 py-8 text-center text-sm font-medium text-slate-900 transition hover:-translate-y-1 hover:border-sky-400/30"
              >
                {area}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-600">
                    <v.icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{v.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading eyebrow="Leadership" title="Meet the founder" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="mt-14"
          >
            <GlassCard hover={false} className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-400 to-indigo-500 font-display text-3xl font-bold text-[#050816]">
                RG
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900">Rebecca Gribble</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-widest text-sky-600">Founder</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Rebecca founded FluxIQ Data to help businesses turn scattered,
                  manual data work into reliable automation and intelligence
                  systems, leading the company&apos;s product direction and client
                  delivery.
                </p>
                <a
                  href="mailto:gribblerebecca006@gmail.com"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-700"
                >
                  <Mail size={16} />
                  gribblerebecca006@gmail.com
                </a>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl" />
            <h2 className="relative font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
              Let&apos;s build your automation layer
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-600">
              Tell us what&apos;s eating your team&apos;s time and we&apos;ll show you what can be automated.
            </p>
            <div className="relative mt-8 flex justify-center">
              <GradientButton to="/contact" icon={ArrowRight}>
                Book Free Consultation
              </GradientButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
