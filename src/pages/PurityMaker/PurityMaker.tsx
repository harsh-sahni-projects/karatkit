import { useMemo, useState } from 'react'
import {
  fillerNeededFrom995,
  pureGoldNeededFromLower,
  type MixResult,
} from '../../utils/purityMix'

type Scenario = 'from995' | 'fromLower'

function ScenarioButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-medium border transition-colors ${
        active
          ? 'bg-yellow-50 border-yellow-500 text-yellow-700'
          : 'bg-white border-gray-200 text-gray-500'
      }`}
    >
      {children}
    </button>
  )
}

function ResultRow({ r, scenario }: { r: MixResult; scenario: Scenario }) {
  const isUnavailable = !!r.note
  const valueClass =
    scenario === 'fromLower'
      ? 'text-yellow-700'
      : 'text-slate-500'
  return (
    <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-gray-800">{r.targetLabel}</p>
        <p className="text-xs text-gray-400">{(r.targetPurity * 100).toFixed(2)}%</p>
      </div>
      {isUnavailable ? (
        <p className="text-xs text-gray-400 italic max-w-[55%] text-right">{r.note}</p>
      ) : (
        <p className={`text-base font-semibold ${valueClass}`}>
          + {r.gramsToAdd} g <span className='font-thin text-sm'>{scenario === 'from995' ? 'silver' : 'gold'}</span>
        </p>
      )}
    </div>
  )
}

export default function PurityMaker() {
  const [scenario, setScenario] = useState<Scenario>('from995')
  const [weight, setWeight] = useState('')
  const [purityInput, setPurityInput] = useState('')

  const results = useMemo<MixResult[]>(() => {
    const w = parseFloat(weight)
    if (!w || w <= 0) return []

    if (scenario === 'from995') {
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
				{scenario === "from995" ? 'Calculate silver to add for target karat' : 'Calculate 99.5% gold to add for target karat'}
			</p>

      <div className="flex gap-2 mb-5">
        <ScenarioButton active={scenario === 'from995'} onClick={() => setScenario('from995')}>
          From Pure Gold <span className='text-xs'>(99.5%)</span>
        </ScenarioButton>
        <ScenarioButton active={scenario === 'fromLower'} onClick={() => setScenario('fromLower')}>
          From lower purity gold
        </ScenarioButton>
      </div>

      <div className="space-y-3 mb-5">
      
        <div>
          
					<label className="block text-sm font-medium text-gray-600 mb-1">
            {scenario === "from995" ? 'Enter weight of Pure Gold (g)' : 'Enter weight of lower purity gold (g)'}
          </label>
					
          <input
            type="number"
            inputMode="decimal"
            placeholder="e.g. 10"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

				{scenario === 'fromLower' && (
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Purity (%) or टैंच
            </label>
            <input
              type="number"
              inputMode="decimal"
              placeholder="e.g. 80"
              value={purityInput}
              onChange={(e) => setPurityInput(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        )}

      </div>

      {results.length > 0 && (
        <>
          <p className="text-xs text-gray-400 mb-2 px-1">
            {scenario === 'from995'
              ? 'Filler to add to your 99.5% gold'
              : '99.5% gold to add to your lower purity gold'}
          </p>
          <div className="space-y-2">
            {results.map((r) => (
              <ResultRow key={r.targetLabel} r={r} scenario={scenario} />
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

