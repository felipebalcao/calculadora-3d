import { useState } from 'react'

const KEYS = {
  filaments: 'calcprint_filaments',
  printers:  'calcprint_printers',
  energy:    'calcprint_energy',
}

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback }
  catch { return fallback }
}

function persist(key, setter, data) {
  setter(data)
  localStorage.setItem(key, JSON.stringify(data))
}

export function useProfiles() {
  const [filaments, setFilaments] = useState(() => load(KEYS.filaments, []))
  const [printers,  setPrinters]  = useState(() => load(KEYS.printers,  []))

  const saveFilament = ({ name, materialType, costPerKg }) =>
    persist(KEYS.filaments, setFilaments, [
      ...filaments,
      { id: Date.now(), name, materialType, costPerKg: Number(costPerKg) },
    ])

  const deleteFilament = (id) =>
    persist(KEYS.filaments, setFilaments, filaments.filter(f => f.id !== id))

  const savePrinter = ({ name, cost, lifespan, watts }) =>
    persist(KEYS.printers, setPrinters, [
      ...printers,
      { id: Date.now(), name, cost: Number(cost), lifespan: Number(lifespan), watts: Number(watts) },
    ])

  const deletePrinter = (id) =>
    persist(KEYS.printers, setPrinters, printers.filter(p => p.id !== id))

  const saveEnergy = (costPerKwh) =>
    localStorage.setItem(KEYS.energy, costPerKwh)

  return { filaments, saveFilament, deleteFilament, printers, savePrinter, deletePrinter, saveEnergy }
}
