import { useState } from 'react'
import { estimateDelivery, validatePincode } from '../../utils/delivery'
import type { DeliveryResult } from '../../types'

interface DeliveryEstimateProps {
  productId: string
  onEstimate?: (productId: string) => void
}

export default function DeliveryEstimate({ productId, onEstimate }: DeliveryEstimateProps) {
  const [pincode, setPincode] = useState('')
  const [floor, setFloor] = useState(0)
  const [hasLift, setHasLift] = useState(false)
  const [result, setResult] = useState<DeliveryResult | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!validatePincode(pincode)) {
      setError('Please enter a valid 6-digit Indian pincode')
      return
    }
    const estimate = estimateDelivery({ pincode, floor, hasLift })
    setResult(estimate)
    onEstimate?.(productId)
  }

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
      <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Get Delivery Estimate
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Pincode */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Delivery Pincode</label>
          <input
            type="text"
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="e.g. 400001"
            maxLength={6}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
          />
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>

        {/* Floor */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Floor Number</label>
            <select
              value={floor}
              onChange={(e) => setFloor(parseInt(e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              <option value={0}>Ground / G+0</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((f) => (
                <option key={f} value={f}>
                  Floor {f}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <label className="flex items-center gap-2 cursor-pointer pb-2">
              <input
                type="checkbox"
                checked={hasLift}
                onChange={(e) => setHasLift(e.target.checked)}
                className="w-4 h-4 accent-brand-500 rounded"
              />
              <span className="text-sm text-gray-700">Has Lift</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
        >
          Calculate Estimate
        </button>
      </form>

      {/* Result */}
      {result && (
        <div className="mt-4 p-4 bg-white border border-green-200 rounded-xl animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-gray-900">Delivery: {result.days}</span>
                <span className="text-sm font-bold text-brand-600">{result.charge}</span>
              </div>
              <p className="text-xs text-gray-500">{result.note}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
