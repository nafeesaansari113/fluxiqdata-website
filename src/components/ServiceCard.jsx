import { motion } from 'framer-motion'
import GlassCard from './GlassCard'

export default function ServiceCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <GlassCard className="group h-full">
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sky-400/0 blur-2xl transition-all duration-500 group-hover:bg-sky-400/20" />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-600 transition-transform duration-300 group-hover:scale-110 group-hover:text-sky-700">
          <Icon size={22} />
        </div>
        <h3 className="relative mt-5 font-display text-lg font-semibold text-slate-900">{title}</h3>
        <p className="relative mt-2.5 text-sm leading-relaxed text-slate-600">{description}</p>
      </GlassCard>
    </motion.div>
  )
}
