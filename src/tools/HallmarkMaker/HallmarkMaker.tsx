import { useEffect, useMemo, useRef, useState } from "react"
import { calculateMixAmount } from "./calculations";
import { MIX_TARGETS } from "./constants";
import ResultRow from "./ResultRow";

export default function HallmarkMaker() {
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState('100');
  const [showAll, setShowAll] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedTarget) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target as Node)) {
        setSelectedTarget(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedTarget]);
  
  const results = useMemo(() => {
    if (weight === '' || purity === '') return [];
    const goldWeight = parseFloat(weight);
    const goldPurity = parseFloat(purity);
    if (isNaN(goldWeight) || isNaN(goldPurity)) return [];

    return MIX_TARGETS.map((target) => {
      const targetPurity = target.purity * 100; // Convert to percentage
      const { gramsToAdd, fillerType } = calculateMixAmount(goldWeight, goldPurity, targetPurity);

      return {
        targetLabel: target.label,
        targetPurity,
        gramsToAdd,
        fillerType,
      };
    });
  }, [weight, purity]);

  return (
    <div className="p-4 max-w-md mx-auto border border-gray-300">
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Hallmark Maker</h1>
      <div className="flex justify-between gap-20">
        <InputField
          label="Gold weight (g)"
          value={weight}
          onChange={setWeight}
          unit="g"
          inputClassName="bg-white"
        />
        <InputField
          label="Purity / टैंच (%)"
          value={purity}
          onChange={setPurity}
          unit="%"
          />
      </div>
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Results</h2>
        {results.length === 0 ? (
          <p className="text-sm text-gray-400">Enter weight and purity to see results.</p>
        ) : (
          <div ref={resultsRef} className="space-y-2">
            {results.slice(0, 3).map((result, index) => (
              <ResultRow
                key={index}
                fillerDetails={result}
                sourceWeight={parseFloat(weight)}
                isSelected={selectedTarget === result.targetLabel}
                onClick={() => setSelectedTarget((prev) => (prev === result.targetLabel ? null : result.targetLabel))}
              />
            ))}
            {results.length > 3 && (
              <div
                className={`grid transition-all duration-300 ease-in-out overflow-hidden
                  ${showAll ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="min-h-0 space-y-2">
                  {results.slice(3).map((result, index) => (
                    <ResultRow
                      key={index}
                      fillerDetails={result}
                      sourceWeight={parseFloat(weight)}
                      isSelected={selectedTarget === result.targetLabel}
                      onClick={() => setSelectedTarget((prev) => (prev === result.targetLabel ? null : result.targetLabel))}
                    />
                  ))}
                </div>
              </div>
            )}
            {results.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="w-full text-center text-sm font-medium text-yellow-700 py-2 hover:underline cursor-pointer"
              >
                {showAll ? 'Show less' : `Show all karats (${results.length})`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

type InputFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit: string;
  inputClassName?: string;
}
function InputField({ label, value, onChange, unit, inputClassName }: InputFieldProps) {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-600 mb-1">
        {label}
      </label>
      <input
        inputMode="decimal"
        className={`w-full border border-gray-300 bg-slate-50 rounded-sm px-4 py-2
          text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-10
          ${inputClassName ?? ''}`}
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={(e) => e.target.select()}
        onMouseUp={(e) => (e.target as HTMLInputElement).select()}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.currentTarget.blur()
          }
        }}
      />
      <span className="absolute right-4 top-11 -translate-y-1/2 text-lg font-light text-slate-400 pointer-events-none">{unit}</span>
    </div>
  )
}
