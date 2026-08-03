import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedBackground from '../components/AnimatedBackground'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import GradientButton from '../components/GradientButton'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <>
      <SEO
        title="Projects"
        description="Explore FluxIQ Data's project portfolio, from government data extraction to AI document processing and lead generation platforms."
        path="/projects"
      />

      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-sky-600"
          >
            Our Projects
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl"
          >
            Automation, <span className="text-gradient">shipped and running</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            A selection of real systems we&apos;ve built for clients across
            government data, finance, e-commerce, and lead generation.
          </motion.p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl" />
            <h2 className="relative font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
              Have a similar project in mind?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-600">
              We&apos;ll show you a working sample before you commit to anything.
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
