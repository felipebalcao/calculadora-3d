const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0)

const styles = {
  default: {
    wrap: 'bg-zinc-800 border-zinc-700',
    label: 'text-zinc-400',
    value: 'text-zinc-100 text-base',
  },
  total: {
    wrap: 'bg-black border-zinc-800',
    label: 'text-zinc-500',
    value: 'text-white text-base',
  },
  sale: {
    wrap: 'bg-gradient-to-br from-orange-500 to-amber-400 border-transparent',
    label: 'text-orange-100',
    value: 'text-white text-lg',
  },
  profit: {
    wrap: 'bg-amber-500/10 border-amber-500/30',
    label: 'text-amber-400',
    value: 'text-amber-300 text-base',
  },
  kit: {
    wrap: 'bg-orange-600/20 border-orange-500/40',
    label: 'text-orange-300',
    value: 'text-orange-100 text-base',
  },
}

export function ResultCard({ label, value, variant = 'default', icon, disabled = false }) {
  const s = styles[variant] ?? styles.default

  return (
    <div className={`rounded-lg border p-2.5 transition-all duration-200
      ${disabled ? 'bg-zinc-900 border-zinc-800 opacity-40' : s.wrap}`}
    >
      <p className={`text-[10px] font-semibold uppercase tracking-widest mb-1
        ${disabled ? 'text-zinc-600' : s.label}`}
      >
        {icon && <span className="mr-0.5">{icon}</span>}
        {label}
      </p>
      <p className={`font-bold tabular-nums leading-none
        ${disabled ? 'line-through text-zinc-600 text-sm' : s.value}`}
      >
        {fmt(value)}
      </p>
    </div>
  )
}
