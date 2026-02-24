import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { ProductCategory } from '../types'
import { PRICE_BUCKETS } from '../types'
import { loadProducts, filterProducts } from '../utils/products'
import ProductCard from '../components/ui/ProductCard'
import SearchBar from '../components/ui/SearchBar'
import CategoryPills from '../components/ui/CategoryPills'
import PriceFilter from '../components/ui/PriceFilter'

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>(
    (searchParams.get('category') as ProductCategory | 'All') || 'All'
  )
  const [priceBucketIdx, setPriceBucketIdx] = useState<number | null>(null)

  const products = useMemo(() => loadProducts(), [])

  const priceRange = priceBucketIdx !== null ? PRICE_BUCKETS[priceBucketIdx] : { min: 0, max: Infinity }

  const filtered = useMemo(
    () => filterProducts(products, query, selectedCategory, priceRange.min, priceRange.max),
    [products, query, selectedCategory, priceRange]
  )

  const handleCategoryChange = (cat: ProductCategory | 'All') => {
    setSelectedCategory(cat)
    setSearchParams(cat !== 'All' ? { category: cat } : {})
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-10 md:py-20">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-medium mb-3">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              3D viewing + AR — free, no app needed
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-3">
              Furniture &amp; Electronics
              <br />
              <span className="text-brand-200">in Stunning 3D</span>
            </h1>
            <p className="text-brand-100 text-base md:text-lg mb-6 leading-relaxed">
              Rotate, zoom, and place products in your room with AR. Enquire instantly on WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#products"
                className="bg-white text-brand-700 font-semibold px-6 py-3 rounded-xl hover:bg-brand-50 transition-colors shadow-lg"
              >
                Browse Showroom
              </a>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi, I'd like to see your 3D showroom catalogue!")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#20bc59] transition-colors shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="border-t border-white/10 bg-white/5 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-3 grid grid-cols-4 gap-2">
            {[
              { label: 'Products', value: `${products.length}+` },
              { label: 'Categories', value: '8' },
              { label: '3D Models', value: `${products.length}` },
              { label: 'Cities', value: '500+' },
            ].map((s) => (
              <div key={s.label} className="text-center py-1">
                <div className="text-lg sm:text-xl font-bold">{s.value}</div>
                <div className="text-[10px] sm:text-xs text-brand-200 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products section */}
      <section id="products" className="max-w-6xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="space-y-4 mb-8">
          <SearchBar value={query} onChange={setQuery} />
          <CategoryPills selected={selectedCategory} onChange={handleCategoryChange} />
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-gray-500">Price:</span>
            <PriceFilter selectedIndex={priceBucketIdx} onChange={setPriceBucketIdx} />
          </div>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-gray-900 text-xl">
            {selectedCategory === 'All' ? 'All Products' : selectedCategory === 'WashingMachine' ? 'Washing Machines' : selectedCategory + 's'}
            <span className="text-sm font-normal text-gray-400 ml-2">({filtered.length} items)</span>
          </h2>
          {(query || selectedCategory !== 'All' || priceBucketIdx !== null) && (
            <button
              onClick={() => {
                setQuery('')
                setSelectedCategory('All')
                setPriceBucketIdx(null)
                setSearchParams({})
              }}
              className="text-xs text-brand-600 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-medium text-lg">No products found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 animate-fade-in">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
