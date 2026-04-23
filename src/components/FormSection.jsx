function Toggle({ enabled, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title={enabled ? 'Desabilitar' : 'Habilitar'}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-1 focus:ring-offset-zinc-900
        ${enabled ? 'bg-orange-500' : 'bg-zinc-600'}`}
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
    <div className={`rounded-xl border overflow-hidden transition-opacity duration-200
      ${disabled ? 'border-zinc-800 opacity-40' : 'border-zinc-800 bg-zinc-900'}`}
    >
      <div className="px-4 py-2 border-b border-zinc-800 flex items-center gap-2 bg-zinc-800/50">
        <span className="text-sm">{icon}</span>
        <h3 className="font-semibold text-zinc-300 text-xs tracking-tight flex-1">{title}</h3>
        {toggleable && <Toggle enabled={enabled} onToggle={onToggle} />}
      </div>

      <div
        className={`px-4 py-3 grid gap-3 transition-all duration-200
          ${cols === 1 ? 'grid-cols-1' : cols === 3 ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}
          ${disabled ? 'pointer-events-none select-none' : ''}`}
      >
        {children}
      </div>
    </div>
  )
}
