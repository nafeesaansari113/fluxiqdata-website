import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedBackground from '../components/AnimatedBackground'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import DataSolutionCard from '../components/DataSolutionCard'
import GradientButton from '../components/GradientButton'
import TechBadge from '../components/TechBadge'
import { services } from '../data/services'
import { dataSolutions } from '../data/dataSolutions'
import { techStack } from '../data/techStack'

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="AI automation, web scraping, data extraction, lead generation, API integration, data cleaning, OCR & PDF processing, competitor intelligence, government data intelligence, real estate intelligence, and product data infrastructure."
        path="/services"
      />

      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-sky-600"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl"
          >
            Everything you need to <span className="text-gradient">automate your data</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            From first extraction to production-ready workflow, we handle the
            full stack of AI and data automation for your business.
          </motion.p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-8">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Data Intelligence Solutions"
            title="Purpose-built platforms for high-value data problems"
            description="Beyond one-off automation, we build and run ongoing intelligence platforms that keep delivering fresh, structured data every single day."
          />
          <div className="mt-16 flex flex-col gap-8">
            {dataSolutions.map((s, i) => (
              <DataSolutionCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <SectionHeading eyebrow="Our Toolkit" title="Powered by a modern, battle-tested stack" />
        <div className="relative mt-14 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex animate-marquee">
            {[...techStack, ...techStack].map((t, i) => (
              <TechBadge key={`${t}-${i}`} name={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-500/30 blur-3xl" />
            <h2 className="relative font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
              Not sure which service fits your need?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-600">
              Book a free consultation and we&apos;ll map out the right solution for your business.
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
