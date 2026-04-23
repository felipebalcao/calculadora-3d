import { useState, useMemo } from 'react'
import { defaultValues, defaultEnabled, calculate, calculateMarketplace } from '../utils/calculations'

export function useCalculator() {
  const [values, setValues]   = useState(() => {
    const savedEnergy = parseFloat(localStorage.getItem('calcprint_energy'))
    return { ...defaultValues, ...(savedEnergy ? { energyCost: savedEnergy } : {}) }
  })
  const [enabled, setEnabled] = useState(defaultEnabled)
  const [kitMode, setKitMode] = useState(false)

  const handleChange = (field, value) => {
    setValues(prev => ({ ...prev, [field]: value }))
  }

  const toggleEnabled = (key) => {
    setEnabled(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleKitMode = () => setKitMode(prev => !prev)

  const reset = () => {
    setValues(defaultValues)
    setEnabled(defaultEnabled)
    setKitMode(false)
  }

  const results = useMemo(() => {
    const safe = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, parseFloat(v) || 0])
    )
    const base = calculate(safe, enabled, kitMode)
    const marketplace = calculateMarketplace(base.kitTotal, safe.profitMargin)
    const kitQty = kitMode ? Math.max(1, Math.round(safe.kitQty) || 1) : 1
    return { ...base, marketplace, kitMode, kitQty, profitMargin: safe.profitMargin }
  }, [values, enabled, kitMode])

  return { values, handleChange, enabled, toggleEnabled, kitMode, toggleKitMode, reset, results }
}
