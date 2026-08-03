import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import GlassCard from './GlassCard'

export default function CaseStudyCard({ study, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <GlassCard className="flex h-full flex-col">
        <span className="w-fit rounded-full bg-sky-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-sky-600">
          {study.industry}
        </span>
        <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">{study.client}</h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          <p><span className="font-semibold text-slate-900">Challenge: </span>{study.challenge}</p>
          <p><span className="font-semibold text-slate-900">Solution: </span>{study.solution}</p>
        </div>

        <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-200 bg-sky-400/5 p-4">
          <TrendingUp size={18} className="mt-0.5 shrink-0 text-sky-600" />
          <p className="text-sm font-medium text-slate-800">{study.result}</p>
        </div>
      </GlassCard>
    </motion.div>
  )
}
