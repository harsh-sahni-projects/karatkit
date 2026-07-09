export interface MixResult {
  targetLabel: string
  targetPurity: number
  gramsToAdd: number
  note?: string
}

export const MIX_TARGETS = [
  { label: '916 Hallmark', purity: 0.925 },
  { label: '23K',          purity: 23 / 24 },
  { label: '22K',          purity: 22 / 24 },
  { label: '21K',          purity: 21 / 24 },
  { label: '18K',          purity: 18 / 24 },
  { label: '14K',          purity: 14 / 24 },
]

// const HIGH_PURITY = 0.995
const HIGH_PURITY = 1;

/**
 * Scenario 1: User has 99.5% gold. How much filler (0% gold) to add?
 * Formula: filler = sourceWeight × (sourcePurity / targetPurity − 1)
 */
export function fillerNeededFrom995(sourceWeight: number): MixResult[] {
  return MIX_TARGETS.map((t) => {
    if (t.purity >= HIGH_PURITY) {
      return { targetLabel: t.label, targetPurity: t.purity, gramsToAdd: 0, note: 'Already above target' }
    }
    const gramsToAdd = round2(sourceWeight * (HIGH_PURITY / t.purity - 1))
    return { targetLabel: t.label, targetPurity: t.purity, gramsToAdd }
  })
}

/**
 * Scenario 2: User has lower purity gold. How much 99.5% gold to add?
 * Formula: x = sourceWeight × (targetPurity − sourcePurity) / (HIGH_PURITY − targetPurity)
 */
export function pureGoldNeededFromLower(
  sourcePurityPercent: number,
  sourceWeight: number
): MixResult[] {
  const sourcePurity = sourcePurityPercent / 100

  return MIX_TARGETS.map((t) => {
    if (t.purity <= sourcePurity) {
      return { targetLabel: t.label, targetPurity: t.purity, gramsToAdd: 0, note: 'Already at or above this karat' }
    }
    if (t.purity >= HIGH_PURITY) {
      return { targetLabel: t.label, targetPurity: t.purity, gramsToAdd: 0, note: 'Cannot reach ≥99.5% by mixing' }
    }
    const gramsToAdd = round2(sourceWeight * (t.purity - sourcePurity) / (HIGH_PURITY - t.purity))
    return { targetLabel: t.label, targetPurity: t.purity, gramsToAdd }
  })
}

function round2(n: number): number {
  return Math.round(n * 1000) / 1000
}
