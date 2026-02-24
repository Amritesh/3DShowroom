import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { formatPrice, calcDiscount } from '../../utils/products'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.mrp ? calcDiscount(product.price, product.mrp) : null
  const poster = product.model.posterUrl

  return (
    <Link
      to={`/p/${product.slug}`}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-brand-200 active:scale-[0.98] transition-all duration-200 overflow-hidden flex flex-col"
    >
      {/* Poster / Placeholder */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        {poster ? (
          <img
            src={poster}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
            <svg className="w-12 h-12 sm:w-16 sm:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span className="text-xs mt-2 font-medium">3D Model</span>
          </div>
        )}

        {/* Discount badge */}
        {discount && discount > 0 && (
          <div className="absolute top-2 left-2 bg-green-500 text-white text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md sm:rounded-lg">
            {discount}% OFF
          </div>
        )}

        {/* 3D + AR badge */}
        <div className="absolute top-2 right-2 bg-brand-500/90 backdrop-blur-sm text-white text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md sm:rounded-lg flex items-center gap-0.5 sm:gap-1">
          <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
          3D+AR
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <span className="text-[10px] sm:text-xs font-semibold text-brand-500 bg-brand-50 px-1.5 sm:px-2 py-0.5 rounded-full self-start mb-1.5 sm:mb-2">
          {product.category === 'WashingMachine' ? 'Washer' : product.category}
        </span>

        <h3 className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug mb-2 flex-1 line-clamp-2 group-hover:text-brand-700 transition-colors">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mt-auto flex-wrap">
          <span className="text-sm sm:text-base font-bold text-gray-900">{formatPrice(product.price)}</span>
          {product.mrp && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through">{formatPrice(product.mrp)}</span>
          )}
        </div>

        {/* Dimensions — hidden on very small screens, shown on sm+ */}
        <p className="hidden sm:block text-xs text-gray-400 mt-0.5 font-mono">
          {product.dimensionsCm.l}×{product.dimensionsCm.w}×{product.dimensionsCm.h} cm
        </p>

        {/* CTA row */}
        <div className="mt-2 sm:mt-3 flex items-center justify-between">
          <span className="text-[10px] sm:text-xs font-semibold text-brand-600 group-hover:underline">
            View 3D →
          </span>
          {/* Color swatches — desktop only to avoid clutter on mobile */}
          <div className="hidden sm:flex gap-1">
            {product.colorOptions?.slice(0, 2).map((c) => (
              <span key={c} className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded truncate max-w-16">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
