import { useState } from 'react'

export function SaveProduct({ onSave }) {
  const [name,  setName]  = useState('')
  const [state, setState] = useState('idle') // idle | saving | done | error

  const handle = async () => {
    if (!name.trim()) return
    setState('saving')
    const { error } = await onSave(name.trim())
    if (error) {
      setState('error')
    } else {
      setState('done')
      setName('')
      setTimeout(() => setState('idle'), 2000)
    }
  }

  return (
    <div className="border-t border-zinc-800 pt-3 space-y-1.5">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Salvar Produto</p>
      <div className="flex gap-1.5">
        <input
          placeholder="Nome do produto..."
          value={name}
          onChange={e => { setName(e.target.value); if (state !== 'idle') setState('idle') }}
          onKeyDown={e => e.key === 'Enter' && name.trim() && handle()}
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5
            text-xs text-zinc-100 placeholder-zinc-600
            focus:outline-none focus:ring-1 focus:ring-orange-500"
        />
        <button
          onClick={handle}
          disabled={!name.trim() || state === 'saving'}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap
            disabled:opacity-40 disabled:cursor-not-allowed
            bg-orange-500 hover:bg-orange-600 text-white"
        >
          {state === 'saving' ? '...' : state === 'done' ? '✓ Salvo' : '💾 Salvar'}
        </button>
      </div>
      {state === 'error' && (
        <p className="text-[10px] text-red-400">Erro ao salvar. Tente novamente.</p>
      )}
    </div>
  )
}
