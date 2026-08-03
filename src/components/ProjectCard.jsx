import { motion } from 'framer-motion'
import { ArrowUpRight, LayoutGrid } from 'lucide-react'
import GlassCard from './GlassCard'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <GlassCard className="group flex h-full flex-col p-0" hover>
        <div
          className={`relative flex h-44 items-center justify-center overflow-hidden rounded-t-3xl bg-gradient-to-br ${project.gradient}`}
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <LayoutGrid className="relative text-slate-900/70 transition-transform duration-500 group-hover:scale-110" size={40} />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-200 bg-slate-900/5 px-3 py-1 text-[11px] font-medium text-sky-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{project.description}</p>
          <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition group-hover:text-sky-700">
            View Project
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </GlassCard>
    </motion.div>
  )
}
