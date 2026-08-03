import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import GlassCard from './GlassCard'

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard className="h-full">
        <Quote className="text-sky-400/50" size={28} />
        <p className="mt-4 text-sm leading-relaxed text-slate-600">&ldquo;{testimonial.quote}&rdquo;</p>
        <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 font-display text-sm font-semibold text-[#050816]">
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{testimonial.name}</p>
            <p className="text-xs text-slate-500">{testimonial.role}</p>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}
