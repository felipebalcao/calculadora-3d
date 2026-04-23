import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(false)

  const fetchProducts = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    setProducts(data ?? [])
    setLoading(false)
  }

  const saveProduct = async (name, values, results) => {
    const { error } = await supabase.from('products').insert({
      name,
      filament_cost:    values.filamentCost,
      piece_weight:     values.pieceWeight,
      printer_watts:    values.printerWatts,
      print_time:       values.printTime,
      energy_cost:      values.energyCost,
      printer_cost:     values.printerCost,
      printer_lifespan: values.printerLifespan,
      labor_time:       values.laborTime,
      labor_cost:       values.laborCost,
      packaging_cost:   values.packagingCost,
      other_costs:      values.otherCosts,
      profit_margin:    values.profitMargin,
      kit_mode:         results.kitMode,
      kit_qty:          results.kitQty,
      unit_total:       results.unitTotal,
      kit_total:        results.kitTotal,
      sale_price:       results.salePrice,
      profit:           results.profit,
      ml_classico:      results.marketplace.mlClassico,
      ml_premium:       results.marketplace.mlPremium,
      shopee:           results.marketplace.shopee,
    })
    return { error }
  }

  const deleteProduct = async (id) => {
    await supabase.from('products').delete().eq('id', id)
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  return { products, loading, fetchProducts, saveProduct, deleteProduct }
}
