import { motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'
import { comparisonRows } from '../data/comparison'

export default function ComparisonTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="glass overflow-hidden rounded-3xl"
    >
      <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-[1.2fr_1.4fr_1.4fr] lg:divide-x lg:divide-y-0">
        {/* Header row (desktop only) */}
        <div className="hidden bg-slate-900/[0.02] px-6 py-5 lg:block">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Feature</span>
        </div>
        <div className="hidden bg-sky-400/10 px-6 py-5 lg:block">
          <span className="text-sm font-semibold text-sky-700">FluxIQ Data</span>
        </div>
        <div className="hidden bg-slate-900/[0.02] px-6 py-5 lg:block">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Typical Freelancer / Agency</span>
        </div>

        {comparisonRows.map((row) => (
          <div key={row.feature} className="contents">
            <div className="border-t border-slate-200 px-6 py-5 lg:border-t-0">
              <span className="text-sm font-semibold text-slate-900">{row.feature}</span>
            </div>
            <div className="flex items-start gap-2 bg-sky-400/5 px-6 py-5">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-600" />
              <span className="text-sm text-slate-700">{row.fluxiq}</span>
            </div>
            <div className="flex items-start gap-2 px-6 py-5">
              <XCircle size={18} className="mt-0.5 shrink-0 text-slate-400" />
              <span className="text-sm text-slate-600">{row.others}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
