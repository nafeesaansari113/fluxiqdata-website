import { clients } from '../data/clients'

export default function ClientLogoMarquee() {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex animate-marquee">
        {[...clients, ...clients].map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="mx-4 flex shrink-0 items-center rounded-2xl border border-slate-200 bg-slate-900/[0.02] px-6 py-4 font-display text-base font-semibold text-slate-500 transition hover:text-slate-800"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
