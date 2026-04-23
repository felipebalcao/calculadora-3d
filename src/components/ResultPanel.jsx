import { ResultCard } from './ResultCard'
import { MarketplacePanel } from './MarketplacePanel'
import { SaveProduct } from './SaveProduct'

export function ResultPanel({ results, enabled = {}, onSave }) {
  const { kitMode, kitQty } = results

  return (
    <div className="space-y-3">
      <div>
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">
          Detalhamento {kitMode && <span className="text-orange-400">(unitário)</span>}
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          <ResultCard label="Filamento"   value={results.filament}    icon="🧵" disabled={!enabled.filament} />
          <ResultCard label="Energia"     value={results.energy}      icon="⚡" disabled={!enabled.energy} />
          <ResultCard label="Desgaste"    value={results.machinewear} icon="⚙️" disabled={!enabled.machinewear} />
          <ResultCard label="Mão de obra" value={results.labor}       icon="🧑‍🔧" disabled={!enabled.labor} />
          <ResultCard label="Embalagem"   value={results.packaging}   icon="📦" disabled={!enabled.packaging} />
          <ResultCard label="Outros"      value={results.other}       icon="📋" disabled={!enabled.other} />
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-3 space-y-1.5">
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">
          Resumo Final
        </p>
        <ResultCard label="Custo Unitário de Produção" value={results.unitTotal} variant="total"  icon="🔢" />
        {kitMode && (
          <ResultCard
            label={`Custo do Kit (${kitQty}× unidades)`}
            value={results.kitTotal}
            variant="kit"
            icon="🎁"
          />
        )}
        <ResultCard
          label={kitMode ? 'Preço de Venda do Kit' : 'Preço de Venda Sugerido'}
          value={results.salePrice}
          variant="sale"
          icon="💰"
        />
        <ResultCard
          label={kitMode ? 'Lucro por Kit' : 'Lucro Estimado'}
          value={results.profit}
          variant="profit"
          icon="📈"
        />
      </div>

      <div className="border-t border-zinc-800 pt-3">
        <MarketplacePanel marketplace={results.marketplace} kitMode={kitMode} margin={results.profitMargin} />
      </div>

      <SaveProduct onSave={onSave} />
    </div>
  )
}
