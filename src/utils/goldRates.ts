export const KARAT_PURITY: Record<string, number> = {
  '24k': 24 / 24,
  '23k': 23 / 24,
  '22k': 22 / 24,
  '21k': 21 / 24,
  '18k': 18 / 24,
  '14k': 14 / 24,
	'916 Hallmark': 0.925
}

export type KaratKey = keyof typeof KARAT_PURITY

export function computeRates(rate24k: number): Record<KaratKey, number> {
  const result: Partial<Record<KaratKey, number>> = {}
  for (const karat in KARAT_PURITY) {
    result[karat as KaratKey] = parseFloat((rate24k * KARAT_PURITY[karat]).toFixed(2))
  }
  return result as Record<KaratKey, number>
}
