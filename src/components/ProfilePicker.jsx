import { useState } from 'react'

export function ProfilePicker({ profiles, onSelect, onSave, onDelete, saveFields, placeholder }) {
  const [selectedId, setSelectedId] = useState('')
  const [saving, setSaving]         = useState(false)
  const [form, setForm]             = useState({})

  const handleSelect = (id) => {
    setSelectedId(id)
    if (id) {
      const profile = profiles.find(p => String(p.id) === id)
      if (profile) onSelect(profile)
    }
  }

  const handleDelete = () => {
    onDelete(Number(selectedId))
    setSelectedId('')
  }

  const handleSave = () => {
    onSave(form)
    setForm({})
    setSaving(false)
  }

  const canSave = saveFields.every(f => form[f.key]?.trim())

  return (
    <div className="space-y-1.5 pb-1 border-b border-zinc-800">
      <div className="flex gap-1.5">
        <select
          value={selectedId}
          onChange={e => handleSelect(e.target.value)}
          className="flex-1 min-w-0 bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1
            text-xs text-zinc-300 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
        >
          <option value="">{placeholder}</option>
          {profiles.map(p => (
            <option key={p.id} value={String(p.id)}>{p.label}</option>
          ))}
        </select>

        {selectedId && (
          <button
            onClick={handleDelete}
            title="Remover perfil"
            className="px-2 py-1 text-xs bg-zinc-800 border border-zinc-700 text-red-400
              hover:bg-red-500/10 rounded-lg transition-colors"
          >
            🗑
          </button>
        )}

        <button
          onClick={() => { setSaving(v => !v); setForm({}) }}
          className={`px-2 py-1 text-xs border rounded-lg transition-colors whitespace-nowrap
            ${saving
              ? 'bg-zinc-700 border-zinc-600 text-zinc-300'
              : 'bg-zinc-800 border-zinc-700 text-orange-400 hover:bg-orange-500/10'}`}
        >
          {saving ? '✕' : '+ Salvar'}
        </button>
      </div>

      {saving && (
        <div className="flex gap-1.5">
          {saveFields.map(f => (
            <input
              key={f.key}
              placeholder={f.placeholder}
              value={form[f.key] || ''}
              onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
              className="flex-1 min-w-0 bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1
                text-xs text-zinc-100 placeholder-zinc-600
                focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          ))}
          <button
            onClick={handleSave}
            disabled={!canSave}
            className="px-3 py-1 text-xs bg-orange-500 text-white rounded-lg
              hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            OK
          </button>
        </div>
      )}
    </div>
  )
}
