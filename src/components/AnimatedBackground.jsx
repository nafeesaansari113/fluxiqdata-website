import { useMemo } from 'react'

export default function AnimatedBackground({ variant = 'hero' }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 10 + Math.random() * 10,
        size: 1 + Math.random() * 2.5,
      })),
    []
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />

      <div className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-sky-500/25 animate-pulse-glow" />
      <div className="absolute top-1/3 -right-32 h-[360px] w-[360px] rounded-full bg-indigo-500/25 animate-float-slow" />
      {variant === 'hero' && (
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-cyan-400/20 animate-float" />
      )}

      <div className="absolute inset-0">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute bottom-0 block rounded-full bg-sky-300/70 animate-particle"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050816]" />
    </div>
  )
}
