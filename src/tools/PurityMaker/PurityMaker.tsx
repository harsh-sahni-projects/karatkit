import { useMemo, useState } from 'react'
import {
  fillerNeededFrom995,
  pureGoldNeededFromLower,
  type MixResult,
} from '../../utils/purityMix'
import { Scenario } from './PurityMaker.constants'
import ScenarioButton from './components/ScenarioButton'
import ResultRow from './components/ResultRow'

const PurityMaker = () => {
  const [scenario, setScenario] = useState<Scenario>(Scenario.FROM_995)
  const [weight, setWeight] = useState('')
  const [purityInput, setPurityInput] = useState('')

  const results = useMemo<MixResult[]>(() => {
    const w = parseFloat(weight)
    if (!w || w <= 0) return []

    if (scenario === Scenario.FROM_995) {
      return fillerNeededFrom995(w)
    }

    const p = parseFloat(purityInput)
    if (!p || p <= 0 || p >= 99.5) return []
    return pureGoldNeededFromLower(p, w)
  }, [scenario, weight, purityInput])

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-semibold text-gray-800 mb-1">916 Maker</h1>
      <p className="text-sm text-gray-400 mb-5">
				{scenario === Scenario.FROM_995 ? 'Calculate copper to add for target karat' : 'Calculate gold to add for target karat'}
			</p>

      <div className="flex gap-2 mb-5">
        <ScenarioButton active={scenario === Scenario.FROM_995} onClick={() => setScenario(Scenario.FROM_995)}>
          From Pure Gold
        </ScenarioButton>
        <ScenarioButton active={scenario === Scenario.FROM_LOWER} onClick={() => setScenario(Scenario.FROM_LOWER)}>
          From lower purity gold
        </ScenarioButton>
      </div>

      <div className="space-y-3 mb-5">
        <div className='relative'>
					<label className="block text-sm font-medium text-gray-600 mb-1">
            {scenario === Scenario.FROM_995 ? 'Enter weight of Pure Gold (g)' : 'Enter weight of lower purity gold (g)'}
          </label>
					
          <input
            type="number"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10"
          />
          <span className="absolute right-4 top-12 -translate-y-1/2 text-lg font-light text-slate-400 pointer-events-none">g</span>
        </div>

				{scenario === Scenario.FROM_LOWER && (
          <div className='relative'>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Purity (%) or टैंच
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={purityInput}
              onChange={(e) => setPurityInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              className="w-full border bg-white border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10"
            />
            <span className="absolute right-4 top-12 -translate-y-1/2 text-sm font-medium text-slate-400 pointer-events-none">%</span>
          </div>
        )}

      </div>

      {results.length > 0 && (
        <>
          <p className="text-xs text-gray-400 mb-2 px-1">
            {scenario === Scenario.FROM_995
              ? 'Copper to add to your 99.5% gold'
              : 'Pure gold to add to your lower purity gold'}
          </p>
          <div className="space-y-2__">
            {results.map((r) => (
              <ResultRow
                key={r.targetLabel}
                r={r}
                scenario={scenario}
                sourceWeight={parseFloat(weight)}
              />
            ))}
          </div>
        </>
      )}

      {results.length === 0 && weight !== '' && (
        <p className="text-sm text-gray-400 text-center mt-4">
          Enter valid inputs to see results.
        </p>
      )}
    </div>
  )
}

export default PurityMaker;
