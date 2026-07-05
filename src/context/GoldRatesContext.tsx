import { createContext, useContext, useState } from 'react'
import { computeRates } from '../utils/goldRates'
import type { KaratKey } from '../utils/goldRates'

const STORAGE_KEY = 'gcalc_gold_rate'

interface StoredRate {
  rate24k: number
  updatedAt: string // ISO string
}

interface GoldRatesContextValue {
  rate24k: number
  setRate24k: (rate: number) => void
  rates: Record<KaratKey, number>
  updatedAt: Date | null
}

const GoldRatesContext = createContext<GoldRatesContextValue | null>(null)

function loadFromStorage(): StoredRate | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredRate) : null
  } catch {
    return null
  }
}

function saveToStorage(rate24k: number) {
  const data: StoredRate = { rate24k, updatedAt: new Date().toISOString() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function GoldRatesProvider({ children }: { children: React.ReactNode }) {
  const stored = loadFromStorage()

  const [rate24k, setRate24kState] = useState<number>(stored?.rate24k ?? 0)
  const [updatedAt, setUpdatedAt] = useState<Date | null>(
    stored?.updatedAt ? new Date(stored.updatedAt) : null
  )

  const rates = computeRates(rate24k)

  function setRate24k(rate: number) {
    setRate24kState(rate)
    if (rate > 0) {
      saveToStorage(rate)
      setUpdatedAt(new Date())
    }
  }

  return (
    <GoldRatesContext.Provider value={{ rate24k, setRate24k, rates, updatedAt }}>
      {children}
    </GoldRatesContext.Provider>
  )
}

export function useGoldRates(): GoldRatesContextValue {
  const ctx = useContext(GoldRatesContext)
  if (!ctx) throw new Error('useGoldRates must be used within GoldRatesProvider')
  return ctx
}

