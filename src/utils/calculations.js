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
}

export const defaultEnabled = {
  filament:    true,
  energy:      true,
  machinewear: true,
  labor:       true,
  packaging:   true,
  other:       true,
}

export function calculate(values, enabled = defaultEnabled) {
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
  } = values

  const filament    = enabled.filament    ? (pieceWeight / 1000) * filamentCost                                          : 0
  const energy      = enabled.energy      ? (printerWatts / 1000) * printTime * energyCost                               : 0
  const hourRate    = printerLifespan > 0 ? printerCost / printerLifespan : 0
  const machinewear = enabled.machinewear ? hourRate * printTime                                                          : 0
  const labor       = enabled.labor       ? laborTime * laborCost                                                         : 0
  const packaging   = enabled.packaging   ? Number(packagingCost)                                                         : 0
  const other       = enabled.other       ? Number(otherCosts)                                                            : 0

  const total     = filament + energy + machinewear + labor + packaging + other
  const salePrice = total * (1 + profitMargin / 100)
  const profit    = salePrice - total

  return { filament, energy, machinewear, labor, packaging, other, total, salePrice, profit }
}

// Calcula o preço que deve ser listado em cada plataforma para que,
// após as taxas, o vendedor receba exatamente o salePrice desejado.
export function calculateMarketplace(salePrice) {
  if (!salePrice || salePrice <= 0) return { mlClassico: 0, mlPremium: 0, shopee: 0 }

  return {
    mlClassico: (salePrice + 6) / (1 - 0.11),  // 11% + R$6 fixo
    mlPremium:  (salePrice + 6) / (1 - 0.16),  // 16% + R$6 fixo
    shopee:     (salePrice + 4) / (1 - 0.20),   // 14% taxa + 6% frete grátis + R$4 fixo
  }
}
