import { PRICE_BUCKETS } from '../../types'

interface PriceFilterProps {
  selectedIndex: number | null
  onChange: (index: number | null) => void
}

export default function PriceFilter({ selectedIndex, onChange }: PriceFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {PRICE_BUCKETS.map((bucket, idx) => {
        const isActive = selectedIndex === idx
        return (
          <button
            key={idx}
            onClick={() => onChange(isActive ? null : idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
              isActive
                ? 'bg-brand-100 text-brand-700 border-2 border-brand-400'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-200 hover:text-brand-600'
            }`}
          >
            {bucket.label}
          </button>
        )
      })}
    </div>
  )
}
