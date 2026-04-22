function Toggle({ enabled, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title={enabled ? 'Desabilitar' : 'Habilitar'}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1
        ${enabled ? 'bg-indigo-500' : 'bg-slate-300'}`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200
          ${enabled ? 'translate-x-[18px]' : 'translate-x-0.5'}`}
      />
    </button>
  )
}

export function FormSection({ title, icon, children, cols = 2, enabled = true, onToggle }) {
  const toggleable = typeof onToggle === 'function'
  const disabled   = toggleable && !enabled

  return (
    <div className={`rounded-2xl border shadow-sm overflow-hidden transition-opacity duration-200
      ${disabled ? 'border-slate-100 opacity-50' : 'border-slate-100 bg-white'}`}
    >
      <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2.5 bg-slate-50/50">
        <span className="text-base">{icon}</span>
        <h3 className="font-semibold text-slate-700 text-sm tracking-tight flex-1">{title}</h3>
        {toggleable && <Toggle enabled={enabled} onToggle={onToggle} />}
      </div>

      <div
        className={`px-5 py-5 grid gap-4 transition-all duration-200
          ${cols === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}
          ${disabled ? 'pointer-events-none select-none' : ''}`}
      >
        {children}
      </div>
    </div>
  )
}
