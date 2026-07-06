import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 rounded-full border-2 border-t-sky-400 border-r-indigo-400 border-b-transparent border-l-transparent animate-spin" />
          <div className="absolute inset-[6px] rounded-full bg-gradient-to-br from-sky-400/20 to-indigo-500/20 blur-md" />
        </div>
        <p className="font-display text-sm tracking-[0.3em] text-slate-400 uppercase">
          Flux<span className="text-gradient">IQ</span>
        </p>
      </div>
    </motion.div>
  )
}
