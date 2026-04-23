export const defaultValues = {
  filamentCost: 80,
  pieceWeight: 50,
  printerWatts: 200,
  printTime: 4,
  energyCost: 0.75,
  printerCost: 2500,
  printerLifespan: 2000,
  laborTime: 1,
  laborCost: 25,
  packagingCost: 2,
  otherCosts: 0,
  profitMargin: 30,
  kitQty: 2,
}

export const defaultEnabled = {
  filament:    true,
  energy:      true,
  machinewear: true,
  labor:       true,
  packaging:   true,
  other:       true,
}

export function calculate(values, enabled = defaultEnabled, kitMode = false) {
  const {
    filamentCost,
    pieceWeight,
    printerWatts,
    printTime,
    energyCost,
    printerCost,
    printerLifespan,
    laborTime,
    laborCost,
    packagingCost,
    otherCosts,
    profitMargin,
    kitQty,
  } = values

  const filament    = enabled.filament    ? (pieceWeight / 1000) * filamentCost        : 0
  const energy      = enabled.energy      ? (printerWatts / 1000) * printTime * energyCost : 0
  const hourRate    = printerLifespan > 0 ? printerCost / printerLifespan : 0
  const machinewear = enabled.machinewear ? hourRate * printTime                        : 0
  const labor       = enabled.labor       ? laborTime * laborCost                       : 0
  const packaging   = enabled.packaging   ? Number(packagingCost)                       : 0
  const other       = enabled.other       ? Number(otherCosts)                          : 0

  const unitTotal = filament + energy + machinewear + labor + packaging + other
  const qty       = kitMode ? Math.max(1, Math.round(kitQty) || 1) : 1
  const kitTotal  = unitTotal * qty
  // Margem sobre o preço de venda: preço = custo / (1 - margem)
  const m         = Math.min(profitMargin / 100, 0.99)
  const salePrice = m > 0 ? kitTotal / (1 - m) : kitTotal
  const profit    = salePrice - kitTotal

  return { filament, energy, machinewear, labor, packaging, other, unitTotal, kitTotal, salePrice, profit }
}

// Preço a listar na plataforma para que, após as taxas,
// o vendedor ainda tenha a margem desejada sobre o valor listado.
// listed = (custo + taxa_fixa) / (1 - taxa_% - margem%)
export function calculateMarketplace(cost, margin) {
  if (!cost || cost <= 0) return { mlClassico: 0, mlPremium: 0, shopee: 0 }
  const m = Math.min((margin || 0) / 100, 0.99)
  return {
    mlClassico: (cost + 6) / (1 - 0.11 - m),  // 11% + R$6 fixo
    mlPremium:  (cost + 6) / (1 - 0.16 - m),  // 16% + R$6 fixo
    shopee:     (cost + 4) / (1 - 0.20 - m),  // 14% + 6% frete grátis + R$4 fixo
  }
}
