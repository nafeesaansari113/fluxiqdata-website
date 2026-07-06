import useCountUp from '../hooks/useCountUp'

export default function StatCounter({ value, suffix = '', label, format }) {
  const { ref, value: current } = useCountUp(value)

  const display = format ? format(current) : `${current.toLocaleString()}${suffix}`

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">{display}</p>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </div>
  )
}
