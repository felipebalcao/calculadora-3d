import { useState } from 'react'
import { useCalculator } from './hooks/useCalculator'
import { useProfiles } from './hooks/useProfiles'
import { useProducts } from './hooks/useProducts'
import { InputField } from './components/InputField'
import { FormSection } from './components/FormSection'
import { ProfilePicker } from './components/ProfilePicker'
import { ResultPanel } from './components/ResultPanel'
import { ProductsDrawer } from './components/ProductsDrawer'

export default function App() {
  const { values, handleChange, enabled, toggleEnabled, kitMode, toggleKitMode, reset, results } = useCalculator()
  const { filaments, saveFilament, deleteFilament, printers, savePrinter, deletePrinter, saveEnergy } = useProfiles()
  const { products, loading, fetchProducts, saveProduct, deleteProduct } = useProducts()
  const [energySaved,  setEnergySaved]  = useState(false)
  const [drawerOpen,   setDrawerOpen]   = useState(false)

  const handleSaveProduct = (name) => saveProduct(name, values, results)

  const handleLoadProduct = (p) => {
    handleChange('filamentCost',    p.filament_cost)
    handleChange('pieceWeight',     p.piece_weight)
    handleChange('printerWatts',    p.printer_watts)
    handleChange('printTime',       p.print_time)
    handleChange('energyCost',      p.energy_cost)
    handleChange('printerCost',     p.printer_cost)
    handleChange('printerLifespan', p.printer_lifespan)
    handleChange('laborTime',       p.labor_time)
    handleChange('laborCost',       p.labor_cost)
    handleChange('packagingCost',   p.packaging_cost)
    handleChange('otherCosts',      p.other_costs)
    handleChange('profitMargin',    p.profit_margin)
  }

  const field   = (name) => ({ value: values[name], onChange: (v) => handleChange(name, v) })
  const section = (key)  => ({ enabled: enabled[key], onToggle: () => toggleEnabled(key) })

  const handleSaveEnergy = () => {
    saveEnergy(values.energyCost)
    setEnergySaved(true)
    setTimeout(() => setEnergySaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans">

      {/* Header */}
      <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm shadow-orange-900">
              <span className="text-base">🖨️</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-white leading-tight">CalcPrint 3D</h1>
              <p className="text-xs text-zinc-500">Calculadora de custo de impressão 3D</p>
            </div>
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-400
              bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors duration-150 mr-1.5"
          >
            <span>📋</span>
            Produtos
          </button>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-400
              bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors duration-150"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Limpar campos
          </button>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* LEFT — Formulário */}
          <div className="flex-1 min-w-0 space-y-2">

            <div className="grid grid-cols-2 gap-2">
              <FormSection title="Material & Filamento" icon="🧵" cols={1} {...section('filament')}>
                <ProfilePicker
                  placeholder="Filamento salvo..."
                  profiles={filaments.map(f => ({ ...f, label: `${f.name} · ${f.materialType} · R$${f.costPerKg}/kg` }))}
                  onSelect={(f) => handleChange('filamentCost', f.costPerKg)}
                  onSave={(form) => saveFilament({ ...form, costPerKg: values.filamentCost })}
                  onDelete={deleteFilament}
                  saveFields={[
                    { key: 'name',         placeholder: 'Nome (ex: Bambu PLA)' },
                    { key: 'materialType', placeholder: 'Tipo (PLA, ABS…)'     },
                  ]}
                />
                <InputField label="Rolo de filamento" unit="R$/kg" {...field('filamentCost')} />
                <InputField label="Peso da peça"      unit="g"     {...field('pieceWeight')} />
              </FormSection>

              <FormSection title="Energia Elétrica" icon="⚡" cols={1} {...section('energy')}>
                <InputField label="Potência"  unit="W"      {...field('printerWatts')} />
                <InputField label="Impressão" unit="h"      step="0.5" {...field('printTime')} />
                <div>
                  <InputField label="Tarifa" unit="R$/kWh" {...field('energyCost')} />
                  <button
                    onClick={handleSaveEnergy}
                    className={`mt-1.5 w-full py-1 text-xs rounded-lg border transition-colors
                      ${energySaved
                        ? 'border-green-500/40 bg-green-500/10 text-green-400'
                        : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:text-orange-400 hover:border-orange-500/40 hover:bg-orange-500/5'}`}
                  >
                    {energySaved ? '✓ Tarifa salva' : '💾 Salvar tarifa'}
                  </button>
                </div>
              </FormSection>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <FormSection title="Desgaste da Máquina" icon="⚙️" cols={1} {...section('machinewear')}>
                <ProfilePicker
                  placeholder="Impressora salva..."
                  profiles={printers.map(p => ({ ...p, label: `${p.name} · ${p.watts}W · ${p.lifespan}h` }))}
                  onSelect={(p) => {
                    handleChange('printerCost',     p.cost)
                    handleChange('printerLifespan', p.lifespan)
                    handleChange('printerWatts',    p.watts)
                  }}
                  onSave={(form) => savePrinter({
                    ...form,
                    cost:     values.printerCost,
                    lifespan: values.printerLifespan,
                    watts:    values.printerWatts,
                  })}
                  onDelete={deletePrinter}
                  saveFields={[{ key: 'name', placeholder: 'Nome da impressora' }]}
                />
                <InputField label="Custo impressora" unit="R$" {...field('printerCost')} />
                <InputField label="Vida útil"        unit="h"  step="100" {...field('printerLifespan')} />
              </FormSection>

              <FormSection title="Mão de Obra" icon="🧑‍🔧" cols={1} {...section('labor')}>
                <InputField label="Tempo"      unit="h"    step="0.25" {...field('laborTime')} />
                <InputField label="Valor/hora" unit="R$/h"             {...field('laborCost')} />
              </FormSection>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <FormSection title="Embalagem" icon="📦" cols={1} {...section('packaging')}>
                <InputField label="Embalagem" unit="R$" {...field('packagingCost')} />
              </FormSection>
              <FormSection title="Outros" icon="📋" cols={1} {...section('other')}>
                <InputField label="Outros custos" unit="R$" {...field('otherCosts')} />
              </FormSection>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <FormSection title="Vender como Kit" icon="🎁" cols={1} enabled={kitMode} onToggle={toggleKitMode}>
                <InputField label="Unidades por kit" unit="un" step="1" {...field('kitQty')} />
              </FormSection>
              <FormSection title="Margem de Lucro" icon="📈" cols={1}>
                <InputField label="Margem de lucro" unit="%" step="1" {...field('profitMargin')} />
              </FormSection>
            </div>

          </div>

          {/* RIGHT — Resultados */}
          <div className="w-full lg:w-72 xl:w-80 shrink-0">
            <div className="sticky top-14 bg-zinc-900 rounded-xl border border-zinc-800 p-4">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-zinc-800">
                <span className="text-sm">📊</span>
                <h2 className="font-bold text-white text-xs">Resultado do Cálculo</h2>
                <span className="ml-auto text-xs text-orange-400 font-semibold bg-orange-500/10 px-2 py-0.5 rounded-full">
                  Tempo real
                </span>
              </div>
              <ResultPanel results={results} enabled={enabled} onSave={handleSaveProduct} />
            </div>
          </div>

        </div>
      </main>

      <ProductsDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        products={products}
        loading={loading}
        onOpen={fetchProducts}
        onLoad={handleLoadProduct}
        onDelete={deleteProduct}
      />

      {/* Footer */}
      <footer className="mt-8 py-4 border-t border-zinc-800">
        <p className="text-center text-xs text-zinc-600">
          CalcPrint 3D · Todos os cálculos acontecem localmente no seu navegador · Nenhum dado é enviado a servidores
        </p>
      </footer>

    </div>
  )
}
