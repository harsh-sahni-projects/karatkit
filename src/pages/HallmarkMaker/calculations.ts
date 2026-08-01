import { FILLER_TYPE } from "./constants";

/**
 * @param goldWeight - weight of the source gold (grams)
 * @param currentPurityPercent - current purity of the source gold (0-100)
 * @param targetPurityPercent - desired purity (0-100)
 */
export function calculateMixAmount(
  goldWeight: number,
  currentPurityPercent: number,
  targetPurityPercent: number
): { gramsToAdd: number; fillerType: FILLER_TYPE } {
  if (currentPurityPercent === targetPurityPercent) {
    return { gramsToAdd: 0, fillerType: FILLER_TYPE.NONE }
  }

  const goldToAdd = roundTo3Decimal((targetPurityPercent - currentPurityPercent) / 100 * goldWeight);
  const fillerToAdd = roundTo3Decimal(goldWeight * (currentPurityPercent / targetPurityPercent - 1));

  return goldToAdd > 0
    ? { gramsToAdd: roundTo3Decimal(goldToAdd), fillerType: FILLER_TYPE.GOLD }
    : fillerToAdd > 0
      ? { gramsToAdd: roundTo3Decimal(fillerToAdd), fillerType: FILLER_TYPE.FILLER }
      : { gramsToAdd: 0, fillerType: FILLER_TYPE.NONE }
}

function roundTo3Decimal(n: number): number {
  return Math.round(n * 1000) / 1000
}

