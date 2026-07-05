import { useState } from 'react'
import { useGoldRates } from '../../context/GoldRatesContext'

const DISPLAY_KARATS = ['916 Hallmark', '23k', '22k', '18k'] as const

function isToday(date: Date): boolean {
  const now = new Date()
  return (
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  )
}

function formatUpdatedAt(date: Date): string {
  return date.toLocaleString('en-IN', {
		day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export default function RateCalculator() {
  const { rate24k, setRate24k, rates, updatedAt } = useGoldRates()
  const [input, setInput] = useState<string>(rate24k > 0 ? String(rate24k) : '')

  function handleChange(value: string) {
    setInput(value)
    const parsed = parseFloat(value)
    setRate24k(isNaN(parsed) ? 0 : parsed)
  }

  const rateIsToday = updatedAt ? isToday(updatedAt) : false

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-semibold text-gray-800 mb-6">Rate Calculator</h1>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Enter today's 24K Rate (₹ per gram)
        </label>
        <input
          type="number"
          inputMode="decimal"
          placeholder="e.g. 7500"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        {updatedAt && (
          <div className={`mt-2 flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg w-fit ${
            rateIsToday
              ? 'bg-green-50 text-green-700 opacity-50'
              : 'bg-orange-50 text-orange-500'
          }`}>
            <span>{rateIsToday ? 'Updated Today' : '⚠ Last updated'}</span>
            <span>·</span>
            <span>{formatUpdatedAt(updatedAt)}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {DISPLAY_KARATS.map((karat) => (
          <div key={karat} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-500 mb-1">{karat}</p>
            <p className="text-lg font-semibold text-gray-800">
              {rate24k > 0 ? `₹ ${rates[karat].toLocaleString('en-IN')}` : '—'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}


