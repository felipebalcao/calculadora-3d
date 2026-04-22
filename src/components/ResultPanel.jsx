import { ResultCard } from './ResultCard'
import { MarketplacePanel } from './MarketplacePanel'

export function ResultPanel({ results, enabled = {} }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
          Detalhamento
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <ResultCard label="Filamento"   value={results.filament}    icon="🧵" disabled={!enabled.filament} />
          <ResultCard label="Energia"     value={results.energy}      icon="⚡" disabled={!enabled.energy} />
          <ResultCard label="Desgaste"    value={results.machinewear} icon="⚙️" disabled={!enabled.machinewear} />
          <ResultCard label="Mão de obra" value={results.labor}       icon="🧑‍🔧" disabled={!enabled.labor} />
          <ResultCard label="Embalagem"   value={results.packaging}   icon="📦" disabled={!enabled.packaging} />
          <ResultCard label="Outros"      value={results.other}       icon="📋" disabled={!enabled.other} />
        </div>
      </div>

      <div className="border-t border-slate-100 pt-5 space-y-2.5">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
          Resumo Final
        </p>
        <ResultCard label="Custo Total de Produção" value={results.total}     variant="total"  icon="🔢" />
        <ResultCard label="Preço de Venda Sugerido" value={results.salePrice} variant="sale"   icon="💰" />
        <ResultCard label="Lucro Estimado"          value={results.profit}    variant="profit" icon="📈" />
      </div>

      <MarketplacePanel marketplace={results.marketplace} />
    </div>
  )
}
