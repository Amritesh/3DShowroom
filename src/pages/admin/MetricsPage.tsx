import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAnalytics } from '../../hooks/useAnalytics'
import { loadProducts, formatPrice } from '../../utils/products'
import { getTotalEvents } from '../../utils/analytics'

export default function MetricsPage() {
  const { analytics, refresh, reset } = useAnalytics()
  const products = useMemo(() => loadProducts(), [])

  const productMap = useMemo(
    () => Object.fromEntries(products.map((p) => [p.id, p])),
    [products]
  )

  const totalEvents = getTotalEvents(analytics)
  const totalViews = Object.values(analytics).reduce((s, p) => s + p.views, 0)
  const totalWhatsApp = Object.values(analytics).reduce((s, p) => s + p.whatsappClicks, 0)
  const totalCalls = Object.values(analytics).reduce((s, p) => s + p.callClicks, 0)
  const totalDelivery = Object.values(analytics).reduce((s, p) => s + p.deliveryEstimates, 0)

  // Sort by most viewed
  const sortedEntries = Object.entries(analytics).sort(
    ([, a], [, b]) => b.views - a.views
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-sm mb-2">
              <Link to="/admin" className="text-gray-500 hover:text-brand-600">Admin</Link>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900 font-medium">Analytics</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Showroom Analytics</h1>
            <p className="text-sm text-gray-500 mt-0.5">Stored locally in browser. No external service.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={refresh}
              className="text-sm font-medium text-gray-600 hover:text-brand-600 bg-white border border-gray-200 px-3 py-2 rounded-lg transition-colors"
            >
              ↻ Refresh
            </button>
            <button
              onClick={() => {
                if (confirm('Clear all analytics data? This cannot be undone.')) reset()
              }}
              className="text-sm font-medium text-red-600 hover:text-red-700 bg-white border border-red-200 px-3 py-2 rounded-lg transition-colors"
            >
              Clear Data
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: 'Total Events',
              value: totalEvents,
              icon: '⚡',
              color: 'text-purple-700',
              bg: 'bg-purple-50',
            },
            { label: 'Product Views', value: totalViews, icon: '👁️', color: 'text-blue-700', bg: 'bg-blue-50' },
            {
              label: 'WhatsApp Clicks',
              value: totalWhatsApp,
              icon: '💬',
              color: 'text-green-700',
              bg: 'bg-green-50',
            },
            { label: 'Call Clicks', value: totalCalls, icon: '📞', color: 'text-brand-700', bg: 'bg-brand-50' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{s.icon}</span>
                <span className={`text-2xl font-bold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-xs text-gray-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Plausible placeholder note */}
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
          <p className="font-medium mb-1">📊 Optional: Upgrade to Plausible Analytics</p>
          <p className="text-xs text-amber-700">
            Uncomment the Plausible script in <code className="bg-amber-100 px-1 rounded">index.html</code> and set your domain for richer, privacy-friendly analytics. Currently disabled.
          </p>
        </div>

        {/* Per-product table */}
        {sortedEntries.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-16 text-center text-gray-400 shadow-sm">
            <p className="text-5xl mb-3">📊</p>
            <p className="font-medium text-gray-600">No analytics data yet</p>
            <p className="text-sm mt-1">Visit product pages to start tracking events.</p>
            <Link to="/" className="mt-4 inline-block text-brand-600 hover:underline text-sm">
              Go to Showroom →
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Product Performance</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Product</th>
                    <th className="text-center px-4 py-3 font-semibold text-gray-600">
                      <span title="Product detail page views">👁 Views</span>
                    </th>
                    <th className="text-center px-4 py-3 font-semibold text-gray-600">
                      <span title="WhatsApp enquiry clicks">💬 WhatsApp</span>
                    </th>
                    <th className="text-center px-4 py-3 font-semibold text-gray-600">
                      <span title="Call button clicks">📞 Calls</span>
                    </th>
                    <th className="text-center px-4 py-3 font-semibold text-gray-600">
                      <span title="Delivery estimate requests">🚚 Delivery</span>
                    </th>
                    <th className="text-center px-4 py-3 font-semibold text-gray-600">Conversion %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {sortedEntries.map(([productId, stats]) => {
                    const product = productMap[productId]
                    const conversion =
                      stats.views > 0
                        ? Math.round(((stats.whatsappClicks + stats.callClicks) / stats.views) * 100)
                        : 0
                    return (
                      <tr key={productId} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          {product ? (
                            <div>
                              <Link
                                to={`/p/${product.slug}`}
                                className="font-medium text-gray-900 hover:text-brand-600 transition-colors"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs text-gray-400">{formatPrice(product.price)}</p>
                            </div>
                          ) : (
                            <span className="text-gray-400 font-mono text-xs">{productId}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-gray-900">{stats.views}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="font-semibold text-green-700">{stats.whatsappClicks}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="font-semibold text-brand-600">{stats.callClicks}</span>
                        </td>
                        <td className="px-4 py-3 text-center text-gray-600">{stats.deliveryEstimates}</td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-1.5">
                              <div
                                className="bg-brand-500 h-1.5 rounded-full"
                                style={{ width: `${Math.min(conversion, 100)}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium text-gray-700">{conversion}%</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Delivery estimates total */}
            {totalDelivery > 0 && (
              <div className="px-5 py-3 border-t border-gray-100 bg-gray-50">
                <p className="text-xs text-gray-500">
                  🚚 Total delivery estimates requested: <strong>{totalDelivery}</strong>
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
