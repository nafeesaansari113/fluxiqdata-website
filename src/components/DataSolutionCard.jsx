import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import GlassCard from './GlassCard'

export default function DataSolutionCard({
  icon: Icon, title, tagline, description, features, idealFor, pricing, index = 0,
}) {
  const reversed = index % 2 === 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
    >
      <GlassCard hover={false} className="overflow-visible p-0">
        <div className={`grid grid-cols-1 lg:grid-cols-5 ${reversed ? 'lg:[direction:rtl]' : ''}`}>
          {/* Visual accent panel */}
          <div
            className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-transparent p-10 lg:col-span-2 lg:[direction:ltr]"
          >
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-400/25 to-indigo-500/25 text-sky-600 ring-1 ring-slate-900/10">
              <Icon size={44} strokeWidth={1.5} />
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:col-span-3 lg:p-10 lg:[direction:ltr]">
            <p className="text-xs font-medium uppercase tracking-widest text-sky-600">{tagline}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{description}</p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check size={16} className="mt-0.5 shrink-0 text-sky-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">Ideal For:</span>
              {idealFor.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-slate-200 bg-slate-900/[0.03] px-3 py-1 text-xs font-medium text-slate-600"
                >
                  {c}
                </span>
              ))}
            </div>

            {pricing && (
              <div className="mt-5 inline-flex items-center rounded-xl border border-sky-400/20 bg-sky-400/5 px-4 py-2 text-sm font-medium text-sky-600">
                {pricing}
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}
