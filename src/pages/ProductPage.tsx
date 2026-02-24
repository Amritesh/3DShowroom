import { useEffect, useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { loadProducts, getSimilarProducts, formatPrice, calcDiscount } from '../utils/products'
import { trackView, trackDeliveryEstimate, trackWhatsAppClick, trackCallClick } from '../utils/analytics'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import ModelViewer from '../components/ui/ModelViewer'
import CTAButtons from '../components/ui/CTAButtons'
import DeliveryEstimate from '../components/ui/DeliveryEstimate'
import SimilarProducts from '../components/ui/SimilarProducts'
import LicenseBadge from '../components/ui/LicenseBadge'

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const [showDelivery, setShowDelivery] = useState(false)

  const products = useMemo(() => loadProducts(), [])
  const product = products.find((p) => p.slug === slug)
  const similar = product ? getSimilarProducts(products, product) : []

  useEffect(() => {
    if (!product) return
    trackView(product.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [product])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
        <p className="text-gray-500 mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link
          to="/"
          className="bg-brand-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-600 transition-colors"
        >
          Back to Showroom
        </Link>
      </div>
    )
  }

  const discount = product.mrp ? calcDiscount(product.price, product.mrp) : null
  const pageUrl = window.location.href
  const waUrl = buildWhatsAppUrl(product.cta.whatsappNumber, product.name, product.price, pageUrl)

  const handleStickyWhatsApp = () => {
    trackWhatsAppClick(product.id)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  const handleStickyCall = () => {
    trackCallClick(product.id)
    window.location.href = `tel:${product.cta.phoneNumber}`
  }

  return (
    <>
      {/* ── STICKY MOBILE CTA BAR ──────────────────────────────────────────── */}
      {/* Stays fixed at the bottom on small screens — primary WhatsApp action always reachable */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-2xl">
        <div className="flex gap-2">
          <button
            onClick={handleStickyWhatsApp}
            className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#1aac4f] text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md"
          >
            <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Enquiry
          </button>
          <button
            onClick={handleStickyCall}
            className="flex items-center justify-center gap-1.5 bg-gray-100 active:bg-gray-200 text-gray-800 font-semibold py-3.5 px-4 rounded-xl text-sm border border-gray-200"
          >
            <svg className="w-5 h-5 text-brand-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call
          </button>
          <button
            onClick={() => setShowDelivery((v) => !v)}
            className="flex items-center justify-center bg-brand-50 active:bg-brand-100 border border-brand-200 text-brand-700 py-3.5 px-3.5 rounded-xl"
            aria-label="Delivery estimate"
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── PAGE CONTENT ───────────────────────────────────────────────────── */}
      {/* pb-24 on mobile clears the sticky CTA bar */}
      <div className="min-h-screen bg-gray-50 pb-24 md:pb-0">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-brand-600 transition-colors flex-shrink-0">
              Showroom
            </Link>
            <span className="text-gray-300">/</span>
            <Link
              to={`/?category=${product.category}`}
              className="text-gray-500 hover:text-brand-600 transition-colors flex-shrink-0"
            >
              {product.category === 'WashingMachine' ? 'Washing Machines' : product.category + 's'}
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">

            {/* ── Left: 3D Viewer ──────────────────────────────────────────── */}
            <div className="space-y-3">
              {/*
                Mobile: tall 4:5 portrait fills most of the screen before scrolling.
                Tablet sm: square. Desktop lg: 4:3 landscape beside info panel.
              */}
              <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/3] bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                <ModelViewer
                  glbUrl={product.model.glbUrl}
                  posterUrl={product.model.posterUrl}
                  alt={product.name}
                  className="w-full h-full"
                  category={product.category}
                  dimensionsCm={product.dimensionsCm}
                />
              </div>

              {/* AR instructions */}
              <div className="bg-gradient-to-r from-indigo-50 to-brand-50 border border-indigo-100 rounded-xl px-4 py-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-base">
                    📐
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">See it in your room (AR)</p>
                    <p className="text-gray-600 text-xs mt-0.5 leading-relaxed">
                      Tap the <strong>AR button</strong> inside the viewer (Android Chrome / Samsung). Use
                      pinch to scale to actual size —{' '}
                      <strong>
                        {product.dimensionsCm.l} × {product.dimensionsCm.w} × {product.dimensionsCm.h} cm
                      </strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* License */}
              <LicenseBadge
                type={product.license.type}
                attribution={product.license.attribution}
                sourceUrl={product.license.sourceUrl}
              />
            </div>

            {/* ── Right: Product Info ───────────────────────────────────────── */}
            <div className="space-y-5">
              {/* Category + stock badges */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
                  {product.category === 'WashingMachine' ? 'Washing Machine' : product.category}
                </span>
                {product.status === 'active' ? (
                  <span className="text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    In Stock
                  </span>
                ) : (
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Name */}
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>

              {/* Price */}
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-extrabold text-gray-900">{formatPrice(product.price)}</span>
                {product.mrp && (
                  <>
                    <span className="text-lg text-gray-400 line-through">{formatPrice(product.mrp)}</span>
                    {discount && (
                      <span className="text-sm font-bold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-lg">
                        {discount}% OFF
                      </span>
                    )}
                  </>
                )}
              </div>

              {/* Colors */}
              {product.colorOptions && product.colorOptions.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Colors</p>
                  <div className="flex flex-wrap gap-2">
                    {product.colorOptions.map((c) => (
                      <span key={c} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg border border-gray-200 font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Dimensions panel */}
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Dimensions</p>
                  <p className="text-xs text-gray-400 font-mono">
                    {product.dimensionsCm.l} × {product.dimensionsCm.w} × {product.dimensionsCm.h} cm
                  </p>
                </div>
                <div className="px-4 py-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: 'Length', value: product.dimensionsCm.l },
                    { label: 'Width', value: product.dimensionsCm.w },
                    { label: 'Height', value: product.dimensionsCm.h },
                  ].map((d) => (
                    <div key={d.label}>
                      <div className="text-2xl font-bold text-gray-900">{d.value}</div>
                      <div className="text-xs text-gray-400 font-medium">cm</div>
                      <div className="text-xs text-gray-500 mt-0.5">{d.label}</div>
                    </div>
                  ))}
                </div>
                {product.weight && (
                  <div className="px-4 pb-3 text-center text-xs text-gray-400">
                    Weight: {product.weight} kg
                  </div>
                )}
              </div>

              {/* Specs */}
              {product.specs.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-800 mb-2.5">Key Specifications</p>
                  <ul className="space-y-2">
                    {product.specs.map((spec, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                        <span className="w-5 h-5 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="leading-relaxed">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>

              {/* CTAs — only shown on md+ (mobile uses sticky bar) */}
              <div className="hidden md:block pt-1">
                <CTAButtons
                  productId={product.id}
                  productName={product.name}
                  price={product.price}
                  whatsappNumber={product.cta.whatsappNumber}
                  phoneNumber={product.cta.phoneNumber}
                  pageUrl={pageUrl}
                  onDeliveryClick={() => setShowDelivery((v) => !v)}
                />
              </div>

              {/* Share */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Share:</span>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: product.name, url: pageUrl })
                    } else {
                      navigator.clipboard.writeText(pageUrl)
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-lg transition-colors text-gray-700 font-medium"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share Product
                </button>
              </div>
            </div>
          </div>

          {/* Delivery Estimate — slides in below main grid on both mobile + desktop */}
          {showDelivery && (
            <div className="mt-8 max-w-lg animate-slide-up">
              <DeliveryEstimate productId={product.id} onEstimate={trackDeliveryEstimate} />
            </div>
          )}

          {/* Similar Products */}
          <SimilarProducts products={similar} />
        </div>
      </div>
    </>
  )
}
