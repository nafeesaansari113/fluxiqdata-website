import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.5 4.5-1.35 8-6.25 8-11.5V6l-8-4z" fill="white" opacity="0.9"/>
              <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-display text-2xl font-bold text-slate-900">
            FluxIQ <span className="text-blue-600">Data</span>
          </span>
        </div>
        {/* Loading bar */}
        <div className="mt-8 h-0.5 w-48 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1, ease: 'easeInOut', repeat: Infinity }}
            className="h-full w-1/2 rounded-full bg-blue-600"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
