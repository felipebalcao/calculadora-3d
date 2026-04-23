import { useEffect } from 'react'

const fmt     = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0)
const fmtDate = (d) => new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })

export function ProductsDrawer({ isOpen, onClose, products, loading, onLoad, onDelete, onOpen }) {
  useEffect(() => { if (isOpen) onOpen() }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* backdrop */}
      <div className="flex-1 bg-black/60" onClick={onClose} />

      {/* panel */}
      <div className="w-full max-w-sm bg-zinc-900 border-l border-zinc-800 flex flex-col h-full">

        <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm">📋</span>
            <h2 className="font-bold text-white text-sm">Produtos Salvos</h2>
            {products.length > 0 && (
              <span className="text-[10px] bg-orange-500/20 text-orange-400 font-semibold px-1.5 py-0.5 rounded-full">
                {products.length}
              </span>
            )}
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300 text-lg leading-none">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {loading && (
            <p className="text-xs text-zinc-500 text-center py-12">Carregando...</p>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-12">
              <p className="text-2xl mb-2">📦</p>
              <p className="text-xs text-zinc-500">Nenhum produto salvo ainda.</p>
              <p className="text-[10px] text-zinc-600 mt-1">Calcule e salve seu primeiro produto.</p>
            </div>
          )}

          {products.map(p => (
            <div key={p.id} className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 space-y-2.5">

              {/* header */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-white text-sm leading-tight">{p.name}</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">
                    {fmtDate(p.created_at)}
                    {p.kit_mode && <span className="ml-1.5 text-violet-400">· Kit {p.kit_qty}×</span>}
                  </p>
                </div>
                <button
                  onClick={() => onDelete(p.id)}
                  className="text-zinc-600 hover:text-red-400 transition-colors text-sm ml-2 shrink-0"
                >🗑</button>
              </div>

              {/* métricas principais */}
              <div className="grid grid-cols-3 gap-1.5">
                <div className="bg-zinc-900 rounded-lg p-2 text-center">
                  <p className="text-[9px] text-zinc-500 mb-0.5">Custo</p>
                  <p className="text-xs font-bold text-zinc-300">{fmt(p.unit_total)}</p>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-2 text-center">
                  <p className="text-[9px] text-orange-300 mb-0.5">Preço</p>
                  <p className="text-xs font-bold text-orange-200">{fmt(p.sale_price)}</p>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2 text-center">
                  <p className="text-[9px] text-amber-400 mb-0.5">Lucro</p>
                  <p className="text-xs font-bold text-amber-300">{fmt(p.profit)}</p>
                </div>
              </div>

              {/* marketplaces */}
              <div className="grid grid-cols-3 gap-1 text-center">
                <div>
                  <p className="text-[9px] text-zinc-600">ML Clássico</p>
                  <p className="text-[10px] text-yellow-400 font-semibold">{fmt(p.ml_classico)}</p>
                </div>
                <div>
                  <p className="text-[9px] text-zinc-600">ML Premium</p>
                  <p className="text-[10px] text-orange-400 font-semibold">{fmt(p.ml_premium)}</p>
                </div>
                <div>
                  <p className="text-[9px] text-zinc-600">Shopee</p>
                  <p className="text-[10px] text-amber-400 font-semibold">{fmt(p.shopee)}</p>
                </div>
              </div>

              {/* carregar */}
              <button
                onClick={() => { onLoad(p); onClose() }}
                className="w-full py-1.5 text-xs font-semibold bg-zinc-700 hover:bg-zinc-600
                  text-zinc-300 rounded-lg transition-colors"
              >
                ↩ Carregar no calculador
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
