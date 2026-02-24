import type { ProductCategory } from '../../types'
import { CATEGORIES, CATEGORY_LABELS } from '../../types'

interface CategoryPillsProps {
  selected: ProductCategory | 'All'
  onChange: (cat: ProductCategory | 'All') => void
}

const ICONS: Record<string, string> = {
  All: '🏠',
  Sofa: '🛋️',
  Chair: '🪑',
  Bed: '🛏️',
  Wardrobe: '🚪',
  Table: '🪵',
  TV: '📺',
  Fridge: '🧊',
  WashingMachine: '🫧',
}

export default function CategoryPills({ selected, onChange }: CategoryPillsProps) {
  const all: Array<ProductCategory | 'All'> = ['All', ...CATEGORIES]

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {all.map((cat) => {
        const isActive = selected === cat
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0 ${
              isActive
                ? 'bg-brand-500 text-white shadow-md shadow-brand-200'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300 hover:text-brand-600'
            }`}
          >
            <span role="img" aria-label={cat}>
              {ICONS[cat]}
            </span>
            {cat === 'All' ? 'All Products' : CATEGORY_LABELS[cat as ProductCategory]}
          </button>
        )
      })}
    </div>
  )
}
