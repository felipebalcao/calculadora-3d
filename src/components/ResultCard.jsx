const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0)

const styles = {
  default: {
    wrap: 'bg-white border-slate-100',
    label: 'text-slate-500',
    value: 'text-slate-800 text-base',
  },
  total: {
    wrap: 'bg-slate-800 border-slate-700',
    label: 'text-slate-400',
    value: 'text-white text-base',
  },
  sale: {
    wrap: 'bg-gradient-to-br from-indigo-600 to-violet-600 border-transparent',
    label: 'text-indigo-200',
    value: 'text-white text-lg',
  },
  profit: {
    wrap: 'bg-emerald-50 border-emerald-200',
    label: 'text-emerald-600',
    value: 'text-emerald-700 text-base',
  },
  kit: {
    wrap: 'bg-violet-700 border-violet-600',
    label: 'text-violet-200',
    value: 'text-white text-base',
  },
}

export function ResultCard({ label, value, variant = 'default', icon, disabled = false }) {
  const s = styles[variant] ?? styles.default

  return (
    <div className={`rounded-lg border p-2.5 transition-all duration-200
      ${disabled ? 'bg-slate-50 border-slate-100 opacity-50' : s.wrap}`}
    >
      <p className={`text-[10px] font-semibold uppercase tracking-widest mb-1
        ${disabled ? 'text-slate-400' : s.label}`}
      >
        {icon && <span className="mr-0.5">{icon}</span>}
        {label}
      </p>
      <p className={`font-bold tabular-nums leading-none
        ${disabled ? 'line-through text-slate-400 text-sm' : s.value}`}
      >
        {fmt(value)}
      </p>
    </div>
  )
}
