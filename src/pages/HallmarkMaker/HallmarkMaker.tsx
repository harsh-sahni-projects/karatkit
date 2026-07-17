export default function HallmarkMaker() {
  return (
    <div className="p-4 max-w-md mx-auto border border-gray-300">
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Hallmark Maker</h1>
      <div className="border_ flex justify-between gap-20">
        
        <div className="relative">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Gold weight (g)
          </label>
          <input
            inputMode="decimal"
            className="w-full border border-gray-300 bg-white rounded-sm px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10"
          />
          <span className="absolute right-4 top-11 -translate-y-1/2 text-lg font-light text-slate-400 pointer-events-none">g</span>
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Purity / टैंच (%)
          </label>
          <input
            inputMode="decimal"
            className="w-full border border-gray-300 bg-slate-50 rounded-sm px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10"
            value="100"
            onFocus={(e) => e.target.select()}
            onMouseUp={(e) => (e.target as HTMLInputElement).select()}
          />
          <span className="absolute right-4 top-11 -translate-y-1/2 text-lg font-light text-slate-400 pointer-events-none">%</span>
        </div>
      </div>
    </div>
  )
}
