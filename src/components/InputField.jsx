export function InputField({ label, value, onChange, unit, hint, step = '0.01' }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 mb-1">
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
            bg-white border border-slate-200 rounded-lg
            text-slate-800 text-sm placeholder-slate-300
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            hover:border-slate-300 transition-all duration-150
          "
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 pointer-events-none select-none">
            {unit}
          </span>
        )}
      </div>
    </div>
  )
}
