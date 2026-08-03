import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlassCard from './GlassCard'

export default function ServiceDashboard({ items }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = items[activeIndex]

  return (
    <GlassCard hover={false} className="p-0">
      <div className="grid grid-cols-1 lg:grid-cols-4">
        {/* Column of tabs */}
        <div className="border-b border-slate-200 lg:col-span-1 lg:border-b-0 lg:border-r">
          <div className="flex overflow-x-auto lg:block lg:overflow-visible">
            {items.map((item, i) => (
              <button
                key={item.title}
                onClick={() => setActiveIndex(i)}
                className={`flex shrink-0 items-center gap-3 whitespace-nowrap px-5 py-4 text-left text-sm font-medium transition lg:w-full ${
                  i === activeIndex
                    ? 'bg-sky-400/10 text-sky-600'
                    : 'text-slate-600 hover:bg-slate-900/[0.03] hover:text-slate-800'
                }`}
              >
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    i === activeIndex ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
                  }`}
                />
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* JSON sample panel */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-widest text-emerald-600">Active</span>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-900/[0.03] px-3 py-1 text-xs text-slate-600">
              Sample response
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-6 pt-4">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <AnimatePresence mode="wait">
            <motion.pre
              key={active.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="overflow-x-auto px-6 pb-6 pt-3 font-mono text-xs leading-relaxed text-sky-800/90 sm:text-sm"
            >
              {JSON.stringify(active.sample, null, 2)}
            </motion.pre>
          </AnimatePresence>
        </div>
      </div>
    </GlassCard>
  )
}
