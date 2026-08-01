import { FILLER_TYPE } from './constants'

type ResultRowProps = {
	fillerDetails: {
		gramsToAdd: number,
		fillerType: FILLER_TYPE,
		targetLabel: string,
		targetPurity: number,
	},
	sourceWeight: number,
	isSelected?: boolean,
	onClick?: () => void,
}

const ResultRow = ({ fillerDetails, sourceWeight, isSelected, onClick }: ResultRowProps) => {
	const valueClass = fillerDetails.fillerType === FILLER_TYPE.GOLD ? 'text-yellow-700' : 'text-slate-500';
	const totalWeight = sourceWeight + fillerDetails.gramsToAdd
	const borderClass = fillerDetails.fillerType === FILLER_TYPE.GOLD
		? 'border-l-4 border-l-yellow-500'
		: fillerDetails.fillerType === FILLER_TYPE.FILLER
			? 'border-l-4 border-l-slate-400'
			: 'border-l-4 border-l-gray-200'
	const selectedClass = fillerDetails.fillerType === FILLER_TYPE.GOLD
		? 'bg-yellow-50 ring-1 ring-yellow-100'
		: fillerDetails.fillerType === FILLER_TYPE.FILLER
			? 'bg-slate-100 ring-1 ring-slate-100'
			: 'bg-white';

	return (
		<div
			onClick={onClick}
			className={`px-4 py-3 pt-5 cursor-pointer transition-colors duration-500
				${isSelected ? selectedClass : 'bg-white'} ${borderClass}`}
		>
			<div className="flex items-start justify-between">
				
				{/* Left */}
				<section>
					<p className="text-sm font-medium text-gray-800">{fillerDetails.targetLabel}</p>
					<p className="text-xs text-gray-400">{fillerDetails.targetPurity.toFixed(2)}%</p>
				</section>

				{/* Right */}
				{fillerDetails.fillerType === FILLER_TYPE.NONE && 
					<p className="text-xs text-gray-300 italic max-w-[55%] text-right">Already {fillerDetails.targetLabel}</p>
				}
				{fillerDetails.fillerType !== FILLER_TYPE.NONE &&
					<div className="text-right">
						<p className={`text-base font-semibold ${valueClass} mb-2`}>
							+ {fillerDetails.gramsToAdd} g <span className='font-thin text-sm'>{fillerDetails.fillerType === FILLER_TYPE.FILLER ? 'filler' : 'gold'}</span>
						</p>
						<p className="inline-flex items-center mt-1 px-2 py-0.5 rounded-md bg-green-50 text-indigo-400 text-xs">
							Total: {sourceWeight}g + {fillerDetails.gramsToAdd}g = {totalWeight.toFixed(3)} g
						</p>
					</div>
				}

			</div>
		</div>
	)
}
export default ResultRow;
