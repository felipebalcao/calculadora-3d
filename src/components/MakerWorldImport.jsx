import { useState } from 'react'

export function MakerWorldImport({ onImport }) {
  const [url, setUrl]       = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus]   = useState(null) // { ok: bool, msg: string }

  const handleImport = async () => {
    if (!url.includes('makerworld.com')) {
      setStatus({ ok: false, msg: 'Cole um link do MakerWorld' })
      return
    }
    setLoading(true)
    setStatus(null)
    try {
      const res  = await fetch(`/api/makerworld?url=${encodeURIComponent(url)}`)
      const data = await res.json()
      if (!res.ok) {
        setStatus({ ok: false, msg: data.error ?? 'Erro desconhecido' })
        return
      }
      onImport(data)
      const title = data.title ? ` — ${data.title}` : ''
      setStatus({ ok: true, msg: `${data.weight}g · ${data.printTime}h importados${title}` })
      setUrl('')
    } catch {
      setStatus({ ok: false, msg: 'Erro de conexão' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 space-y-2">
      <div className="flex items-center gap-2">
        <span className="text-sm">🌐</span>
        <h3 className="text-xs font-semibold text-zinc-300 tracking-tight">Importar do MakerWorld</h3>
        <span className="text-[10px] text-zinc-500 ml-auto">Preenche peso e tempo</span>
      </div>

      <div className="flex gap-1.5">
        <input
          type="url"
          placeholder="https://makerworld.com/pt/models/..."
          value={url}
          onChange={e => { setUrl(e.target.value); setStatus(null) }}
          onKeyDown={e => e.key === 'Enter' && !loading && url && handleImport()}
          className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5
            text-xs text-zinc-100 placeholder-zinc-600
            focus:outline-none focus:ring-1 focus:ring-orange-500"
        />
        <button
          onClick={handleImport}
          disabled={loading || !url}
          className="px-3 py-1.5 text-xs font-semibold bg-orange-500 text-white rounded-lg
            hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {loading ? '...' : '↓ Importar'}
        </button>
      </div>

      {status && (
        <p className={`text-[10px] leading-relaxed ${status.ok ? 'text-green-400' : 'text-red-400'}`}>
          {status.ok ? '✓ ' : '✗ '}{status.msg}
        </p>
      )}
    </div>
  )
}
