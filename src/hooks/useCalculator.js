import { useState, useMemo } from 'react'
import { defaultValues, defaultEnabled, calculate, calculateMarketplace } from '../utils/calculations'

export function useCalculator() {
  const [values, setValues]   = useState(defaultValues)
  const [enabled, setEnabled] = useState(defaultEnabled)

  const handleChange = (field, value) => {
    setValues(prev => ({ ...prev, [field]: value }))
  }

  const toggleEnabled = (key) => {
    setEnabled(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const reset = () => {
    setValues(defaultValues)
    setEnabled(defaultEnabled)
  }

  const results = useMemo(() => {
    const safe = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, parseFloat(v) || 0])
    )
    const base = calculate(safe, enabled)
    const marketplace = calculateMarketplace(base.salePrice)
    return { ...base, marketplace }
  }, [values, enabled])

  return { values, handleChange, enabled, toggleEnabled, reset, results }
}
