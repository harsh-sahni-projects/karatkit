import type { MixResult } from '../../../utils/purityMix'
import { Scenario } from '../../PurityMaker/PurityMaker.constants'

type ResultRowProps = {
	r: MixResult
	scenario: Scenario
	sourceWeight: number
}

const ResultRow = ({ r, scenario, sourceWeight }: ResultRowProps) => {
	const isUnavailable = !!r.note
	const valueClass = scenario === Scenario.FROM_LOWER ? 'text-yellow-700' : 'text-slate-500';
	const totalWeight = sourceWeight + r.gramsToAdd

	return (
		<div className="bg-white px-4 py-3 pt-5 rounded-xl__ border__ border-gray-200__">
			<div className="flex items-start justify-between">
				
				{/* Left */}
				<div>
					<p className="text-sm font-medium text-gray-800">{r.targetLabel}</p>
					<p className="text-xs text-gray-400">{(r.targetPurity * 100).toFixed(2)}%</p>
				</div>

				{/* Right */}
				{isUnavailable
					?
					<p className="text-xs text-gray-400 italic max-w-[55%] text-right">{r.note}</p>
					:
					<div className="text-right">
						<p className={`text-base font-semibold ${valueClass} mb-2`}>
							+ {r.gramsToAdd} g <span className='font-thin text-sm'>{scenario === Scenario.FROM_995 ? 'copper' : 'gold'}</span>
						</p>
						<p className="inline-flex items-center mt-1 px-2 py-0.5 rounded-md bg-green-50 text-indigo-600 text-xs">
							Total: {sourceWeight}g + {r.gramsToAdd}g = {totalWeight.toFixed(3)} g
						</p>
					</div>
				}

			</div>
		</div>
	)
}
export default ResultRow;