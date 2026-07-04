import { createContext, useContext, useState } from 'react'
import { computeRates } from '../utils/goldRates'
import type { KaratKey } from '../utils/goldRates'

interface GoldRatesContextValue {
  rate24k: number
  setRate24k: (rate: number) => void
  rates: Record<KaratKey, number>
}

const GoldRatesContext = createContext<GoldRatesContextValue | null>(null)

export function GoldRatesProvider({ children }: { children: React.ReactNode }) {
  const [rate24k, setRate24k] = useState<number>(0)
  const rates = computeRates(rate24k)

  return (
    <GoldRatesContext.Provider value={{ rate24k, setRate24k, rates }}>
      {children}
    </GoldRatesContext.Provider>
  )
}

export function useGoldRates(): GoldRatesContextValue {
  const ctx = useContext(GoldRatesContext)
  if (!ctx) throw new Error('useGoldRates must be used within GoldRatesProvider')
  return ctx
}
