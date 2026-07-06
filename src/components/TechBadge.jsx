export default function TechBadge({ name }) {
  return (
    <span className="mx-3 inline-flex shrink-0 items-center rounded-full glass px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:text-sky-300 hover:border-sky-400/40">
      {name}
    </span>
  )
}
