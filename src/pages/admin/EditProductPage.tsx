import { useParams, useNavigate, Link } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts'
import type { Product } from '../../types'
import ProductForm from '../../components/admin/ProductForm'

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { products, addProduct, updateProduct, createNewProduct } = useProducts()

  const isNew = id === 'new'
  const existing = isNew ? null : products.find((p) => p.id === id)

  if (!isNew && !existing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Product Not Found</h1>
        <Link to="/admin" className="text-brand-600 hover:underline text-sm">
          Back to Admin
        </Link>
      </div>
    )
  }

  const initial: Product = isNew
    ? ({ id: 'new', ...createNewProduct() } as Product)
    : (existing as Product)

  const handleSave = (data: Product) => {
    if (isNew) {
      addProduct(data)
    } else {
      updateProduct(data.id, data)
    }
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <Link to="/admin" className="text-gray-500 hover:text-brand-600 transition-colors">
            Admin
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">
            {isNew ? 'New Product' : `Edit: ${existing?.name}`}
          </span>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            {isNew ? 'Add New Product' : 'Edit Product'}
          </h1>
          {!isNew && (
            <a
              href={`/p/${existing?.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-600 transition-colors bg-white border border-gray-200 px-3 py-2 rounded-lg"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Preview
            </a>
          )}
        </div>

        <ProductForm
          initial={initial}
          onSave={handleSave}
          onCancel={() => navigate('/admin')}
          isNew={isNew}
        />
      </div>
    </div>
  )
}
