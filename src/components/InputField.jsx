export function InputField({ label, value, onChange, unit, hint, step = '0.01' }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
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
            w-full pl-4 pr-14 py-2.5
            bg-white border border-slate-200 rounded-xl
            text-slate-800 text-sm placeholder-slate-300
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            hover:border-slate-300 transition-all duration-150
          "
        />
        {unit && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 pointer-events-none select-none">
            {unit}
          </span>
        )}
      </div>
      {hint && (
        <p className="mt-1 text-xs text-slate-400 leading-relaxed">{hint}</p>
      )}
    </div>
  )
}
