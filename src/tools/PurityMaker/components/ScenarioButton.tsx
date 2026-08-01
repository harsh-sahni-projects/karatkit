type ScenarioButtonProps = {
	active: boolean
	onClick: () => void,
	children: React.ReactNode
}

const ScenarioButton = ({	active,	onClick, children }: ScenarioButtonProps) => {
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

export default ScenarioButton;