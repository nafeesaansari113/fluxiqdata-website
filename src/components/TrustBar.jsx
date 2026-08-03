import { motion } from 'framer-motion'
import { trustBadges } from '../data/trustBadges'

export default function TrustBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="glass mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 rounded-3xl px-8 py-7"
    >
      {trustBadges.map((badge, i) => (
        <div key={badge.label} className="flex items-center gap-3">
          <div className="text-center">
            <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">{badge.value}</p>
            <p className="mt-0.5 text-xs uppercase tracking-widest text-slate-600">{badge.label}</p>
          </div>
          {i < trustBadges.length - 1 && (
            <span className="hidden h-10 w-px bg-slate-200 sm:block" />
          )}
        </div>
      ))}
    </motion.div>
  )
}
