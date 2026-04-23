import { useCalculator } from './hooks/useCalculator'
import { InputField } from './components/InputField'
import { FormSection } from './components/FormSection'
import { ResultPanel } from './components/ResultPanel'

export default function App() {
  const { values, handleChange, enabled, toggleEnabled, kitMode, toggleKitMode, reset, results } = useCalculator()

  const field   = (name) => ({ value: values[name], onChange: (v) => handleChange(name, v) })
  const section = (key)  => ({ enabled: enabled[key], onToggle: () => toggleEnabled(key) })

  return (
    <div className="min-h-screen bg-slate-50 font-sans">

      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-indigo-200">
              <span className="text-base">🖨️</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-800 leading-tight">CalcPrint 3D</h1>
              <p className="text-xs text-slate-400">Calculadora de custo de impressão 3D</p>
            </div>
          </div>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500
              bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150"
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
                <InputField label="Rolo de filamento" unit="R$/kg" {...field('filamentCost')} />
                <InputField label="Peso da peça"      unit="g"     {...field('pieceWeight')} />
              </FormSection>
              <FormSection title="Energia Elétrica" icon="⚡" cols={1} {...section('energy')}>
                <InputField label="Potência" unit="W"      {...field('printerWatts')} />
                <InputField label="Impressão" unit="h"    step="0.5" {...field('printTime')} />
                <InputField label="Tarifa"   unit="R$/kWh" {...field('energyCost')} />
              </FormSection>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <FormSection title="Desgaste da Máquina" icon="⚙️" cols={1} {...section('machinewear')}>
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
            <div className="sticky top-14 bg-white rounded-xl border border-slate-100 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-100">
                <span className="text-sm">📊</span>
                <h2 className="font-bold text-slate-800 text-xs">Resultado do Cálculo</h2>
                <span className="ml-auto text-xs text-indigo-500 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full">
                  Tempo real
                </span>
              </div>
              <ResultPanel results={results} enabled={enabled} />
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-6 border-t border-slate-100">
        <p className="text-center text-xs text-slate-400">
          CalcPrint 3D · Todos os cálculos acontecem localmente no seu navegador · Nenhum dado é enviado a servidores
        </p>
      </footer>

    </div>
  )
}
