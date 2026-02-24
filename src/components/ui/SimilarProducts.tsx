import type { Product } from '../../types'
import ProductCard from './ProductCard'

interface SimilarProductsProps {
  products: Product[]
}

export default function SimilarProducts({ products }: SimilarProductsProps) {
  if (products.length === 0) return null

  return (
    <section className="mt-16">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Similar Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
