import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { CATEGORY_LABELS } from '../../types'
import { useProducts } from '../../hooks/useProducts'
import { useAdminAuth } from '../../hooks/useAdminAuth'
import { formatPrice } from '../../utils/products'
import { ProductsArraySchema } from '../../schema/product'

export default function AdminDashboard() {
  const { products, deleteProduct, toggleStatus, importProducts } = useProducts()
  const { logout } = useAdminAuth()
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [importError, setImportError] = useState('')
  const [importSuccess, setImportSuccess] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `showroom-products-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError('')
    setImportSuccess('')
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string)
        const result = ProductsArraySchema.safeParse(parsed)
        if (!result.success) {
          setImportError(`Validation failed: ${result.error.errors[0].message}`)
          return
        }
        importProducts(result.data as Product[])
        setImportSuccess(`Imported ${result.data.length} products successfully!`)
      } catch {
        setImportError('Invalid JSON file.')
      }
    }
    reader.readAsText(file)
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteProduct(id)
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(id)
    }
  }

  const active = products.filter((p) => p.status === 'active').length
  const inactive = products.filter((p) => p.status === 'inactive').length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage your showroom products</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/metrics"
              className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Metrics
            </Link>
            <button
              onClick={logout}
              className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Products', value: products.length, icon: '📦', color: 'bg-blue-50 text-blue-700' },
            { label: 'Active', value: active, icon: '✅', color: 'bg-green-50 text-green-700' },
            { label: 'Inactive', value: inactive, icon: '⏸️', color: 'bg-amber-50 text-amber-700' },
            { label: 'Categories', value: new Set(products.map((p) => p.category)).size, icon: '🗂️', color: 'bg-purple-50 text-purple-700' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{s.icon}</span>
                <span className={`text-2xl font-bold ${s.color.split(' ')[1]}`}>{s.value}</span>
              </div>
              <p className="text-xs text-gray-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Actions toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex gap-3">
            <Link
              to="/admin/edit/new"
              className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
            >
              <span>+</span> Add Product
            </Link>
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 hover:border-brand-300 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Showroom
            </Link>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-brand-600 bg-white border border-gray-200 px-3 py-2 rounded-lg transition-colors"
            >
              ⬇ Export JSON
            </button>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-brand-600 bg-white border border-gray-200 px-3 py-2 rounded-lg transition-colors cursor-pointer">
              ⬆ Import JSON
              <input
                ref={fileRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Import feedback */}
        {importError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{importError}</div>
        )}
        {importSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">{importSuccess}</div>
        )}

        {/* Products Table */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Product</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Category</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-600">Price</th>
                  <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.model.posterUrl ? (
                          <img
                            src={product.model.posterUrl}
                            alt={product.name}
                            className="w-10 h-10 rounded-lg object-cover bg-gray-100 flex-shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0 text-xl">
                            📦
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-gray-900 leading-snug">{product.name}</p>
                          <p className="text-xs text-gray-400">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {CATEGORY_LABELS[product.category] ?? product.category}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">
                      {formatPrice(product.price)}
                      {product.mrp && (
                        <div className="text-xs text-gray-400 font-normal line-through">
                          {formatPrice(product.mrp)}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleStatus(product.id)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                          product.status === 'active'
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {product.status === 'active' ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/p/${product.slug}`}
                          target="_blank"
                          className="text-gray-400 hover:text-brand-500 transition-colors p-1"
                          title="Preview"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Link>
                        <Link
                          to={`/admin/edit/${product.id}`}
                          className="text-gray-400 hover:text-brand-500 transition-colors p-1"
                          title="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className={`transition-colors p-1 ${
                            deleteConfirm === product.id
                              ? 'text-red-600 animate-pulse'
                              : 'text-gray-400 hover:text-red-500'
                          }`}
                          title={deleteConfirm === product.id ? 'Click again to confirm delete' : 'Delete'}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {products.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-5xl mb-3">📦</p>
              <p className="font-medium">No products yet</p>
              <Link to="/admin/edit/new" className="text-sm text-brand-600 hover:underline mt-1 block">
                Add your first product →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
