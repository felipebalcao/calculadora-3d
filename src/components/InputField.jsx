export function InputField({ label, value, onChange, unit, hint, step = '0.01' }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-zinc-400 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          min="0"
          step={step}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="0"
          className="
            w-full pl-3 pr-12 py-1.5
            bg-zinc-800 border border-zinc-700 rounded-lg
            text-zinc-100 text-sm placeholder-zinc-600
            focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
            hover:border-zinc-600 transition-all duration-150
          "
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-zinc-500 pointer-events-none select-none">
            {unit}
          </span>
        )}
      </div>
    </div>
  )
}
