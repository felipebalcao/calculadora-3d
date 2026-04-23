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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200">
              <span className="text-xl">🖨️</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 leading-tight">CalcPrint 3D</h1>
              <p className="text-xs text-slate-400 font-medium">Calculadora de custo de impressão 3D</p>
            </div>
          </div>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-500
              bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors duration-150"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Limpar campos
          </button>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* LEFT — Formulário */}
          <div className="flex-1 min-w-0 space-y-4">

            <FormSection title="Material & Filamento" icon="🧵" {...section('filament')}>
              <InputField
                label="Valor do rolo de filamento"
                unit="R$/kg"
                hint="Preço pago pelo kg de filamento"
                {...field('filamentCost')}
              />
              <InputField
                label="Peso da peça"
                unit="g"
                hint="Peso estimado da peça impressa"
                {...field('pieceWeight')}
              />
            </FormSection>

            <FormSection title="Energia Elétrica" icon="⚡" {...section('energy')}>
              <InputField
                label="Potência da impressora"
                unit="W"
                hint="Consumo médio em operação"
                {...field('printerWatts')}
              />
              <InputField
                label="Tempo de impressão"
                unit="h"
                hint="Duração total da impressão"
                step="0.5"
                {...field('printTime')}
              />
              <InputField
                label="Tarifa de energia"
                unit="R$/kWh"
                hint="Valor cobrado pela distribuidora"
                {...field('energyCost')}
              />
            </FormSection>

            <FormSection title="Desgaste da Máquina" icon="⚙️" {...section('machinewear')}>
              <InputField
                label="Custo da impressora"
                unit="R$"
                hint="Valor pago pela impressora"
                {...field('printerCost')}
              />
              <InputField
                label="Vida útil estimada"
                unit="h"
                hint="Horas de operação esperadas"
                step="100"
                {...field('printerLifespan')}
              />
            </FormSection>

            <FormSection title="Mão de Obra" icon="🧑‍🔧" {...section('labor')}>
              <InputField
                label="Tempo de mão de obra"
                unit="h"
                hint="Horas trabalhadas nesta peça"
                step="0.25"
                {...field('laborTime')}
              />
              <InputField
                label="Valor da hora trabalhada"
                unit="R$/h"
                hint="Custo por hora do operador"
                {...field('laborCost')}
              />
            </FormSection>

            <FormSection title="Embalagem" icon="📦" {...section('packaging')}>
              <InputField
                label="Custo de embalagem"
                unit="R$"
                {...field('packagingCost')}
              />
            </FormSection>

            <FormSection title="Outros Custos Adicionais" icon="📋" {...section('other')}>
              <InputField
                label="Valor adicional"
                unit="R$"
                hint="Ex: pós-processamento, frete, falhas"
                {...field('otherCosts')}
              />
            </FormSection>

            <FormSection title="Vender como Kit" icon="🎁" enabled={kitMode} onToggle={toggleKitMode}>
              <div className="sm:col-span-2">
                <InputField
                  label="Unidades por kit"
                  unit="un"
                  hint="Quantidade de peças que compõem o kit — a margem e as taxas de marketplace serão aplicadas sobre o custo total do kit"
                  step="1"
                  {...field('kitQty')}
                />
              </div>
            </FormSection>

            <FormSection title="Margem de Lucro" icon="📈">
              <div className="sm:col-span-2">
                <InputField
                  label="Margem de lucro desejada"
                  unit="%"
                  hint="Percentual aplicado sobre o custo total de produção"
                  step="1"
                  {...field('profitMargin')}
                />
              </div>
            </FormSection>

          </div>

          {/* RIGHT — Resultados */}
          <div className="w-full lg:w-80 xl:w-96 shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
                <span className="text-base">📊</span>
                <h2 className="font-bold text-slate-800 text-sm">Resultado do Cálculo</h2>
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
