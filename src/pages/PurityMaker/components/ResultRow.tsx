import type { MixResult } from '../../../utils/purityMix'
import { Scenario } from '../../PurityMaker/PurityMaker.constants'

type ResultRowProps = {
	r: MixResult
	scenario: Scenario
}

const ResultRow = ({ r, scenario }: ResultRowProps) => {
	const isUnavailable = !!r.note
	const valueClass = scenario === Scenario.FROM_LOWER ? 'text-yellow-700' : 'text-slate-500';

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
					+ {r.gramsToAdd} g <span className='font-thin text-sm'>{scenario === Scenario.FROM_995 ? 'copper' : 'gold'}</span>
				</p>
			)}
		</div>
	)
}
export default ResultRow;