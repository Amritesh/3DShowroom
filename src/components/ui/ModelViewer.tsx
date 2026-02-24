import { useEffect, useRef, useState } from 'react'
import type { ProductCategory, ProductDimensions } from '../../types'

// Declare model-viewer as a valid JSX element with full AR attribute set
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string
          poster?: string
          alt?: string
          ar?: boolean
          'ar-modes'?: string
          'ar-scale'?: 'auto' | 'fixed'
          'ar-placement'?: 'floor' | 'wall'
          'camera-controls'?: boolean
          'auto-rotate'?: boolean
          'auto-rotate-delay'?: number
          'rotation-per-second'?: string
          'shadow-intensity'?: string
          'shadow-softness'?: string
          'environment-image'?: string
          exposure?: string
          'ios-src'?: string
          loading?: 'auto' | 'lazy' | 'eager'
          reveal?: 'auto' | 'interaction' | 'manual'
          'camera-orbit'?: string
          'min-camera-orbit'?: string
          'max-camera-orbit'?: string
          'field-of-view'?: string
          'interaction-prompt'?: 'auto' | 'none'
          'interaction-prompt-threshold'?: number
          'touch-action'?: string
          style?: React.CSSProperties
        },
        HTMLElement
      >
    }
  }
}

// Wall-placement categories (wall-mounted screens) vs everything else on the floor
const WALL_CATEGORIES: ProductCategory[] = ['TV']

function getArPlacement(category?: ProductCategory): 'floor' | 'wall' {
  if (category && WALL_CATEGORIES.includes(category)) return 'wall'
  return 'floor'
}

interface ModelViewerProps {
  glbUrl: string
  posterUrl?: string
  alt: string
  className?: string
  category?: ProductCategory
  dimensionsCm?: ProductDimensions
}

export default function ModelViewer({
  glbUrl,
  posterUrl,
  alt,
  className = '',
  category,
  dimensionsCm,
}: ModelViewerProps) {
  const ref = useRef<HTMLElement>(null)
  const [interacted, setInteracted] = useState(false)
  const [arAvailable, setArAvailable] = useState(false)

  const arPlacement = getArPlacement(category)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Check AR availability after model loads
    const onLoad = () => {
      // model-viewer exposes canActivateAR on the element after load
      setArAvailable(!!(el as unknown as Record<string, unknown>).canActivateAR)
    }
    el.addEventListener('load', onLoad)

    // Stop the rotate hint once user starts dragging
    const onInteract = () => setInteracted(true)
    el.addEventListener('camera-change', onInteract, { once: true })

    // Lazy load via IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) observer.disconnect() },
      { threshold: 0.1 }
    )
    observer.observe(el)

    return () => {
      el.removeEventListener('load', onLoad)
      observer.disconnect()
    }
  }, [])

  return (
    <div className={`relative bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl overflow-hidden ${className}`}>
      <model-viewer
        ref={ref}
        src={glbUrl}
        poster={posterUrl}
        alt={alt}
        camera-controls
        auto-rotate
        auto-rotate-delay={800}
        rotation-per-second="18deg"
        shadow-intensity="1.2"
        shadow-softness="0.7"
        environment-image="neutral"
        exposure="1.1"
        loading="lazy"
        reveal="auto"
        camera-orbit="45deg 75deg 105%"
        min-camera-orbit="auto 0deg auto"
        max-camera-orbit="auto 180deg auto"
        field-of-view="30deg"
        interaction-prompt="auto"
        interaction-prompt-threshold={600}
        touch-action="pan-y"
        ar
        ar-modes="scene-viewer quick-look webxr"
        ar-scale="auto"
        ar-placement={arPlacement}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      />

      {/* Real dimensions badge — top-right, always visible */}
      {dimensionsCm && (
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] px-2.5 py-1.5 rounded-lg font-mono leading-tight pointer-events-none select-none">
          <div className="text-gray-400 text-[9px] mb-0.5 font-sans uppercase tracking-wide">L × W × H cm</div>
          {dimensionsCm.l} × {dimensionsCm.w} × {dimensionsCm.h}
        </div>
      )}

      {/* AR prompt badge — bottom-right */}
      {arAvailable && (
        <div className="absolute bottom-3 right-3 pointer-events-none">
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-white/60 animate-fade-in">
            <span className="text-base leading-none" role="img" aria-label="AR">📱</span>
            <span>View in Room</span>
          </div>
        </div>
      )}

      {/* Static AR nudge for when we can't yet detect support (shown on first paint) */}
      {!arAvailable && (
        <div className="absolute bottom-3 right-3 pointer-events-none">
          <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200/60">
            <span className="text-sm leading-none">🪄</span>
            <span className="hidden sm:inline">Tap AR in viewer</span>
            <span className="sm:hidden">AR</span>
          </div>
        </div>
      )}

      {/* Rotate hint — fades after first camera move */}
      {!interacted && (
        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 rounded-lg pointer-events-none flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 opacity-80 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="hidden sm:inline">Drag to rotate</span>
          <span className="sm:hidden">Touch &amp; rotate</span>
        </div>
      )}

      {/* Wall-mount hint for TVs */}
      {arPlacement === 'wall' && (
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded pointer-events-none font-medium tracking-wide">
          WALL MOUNT IN AR
        </div>
      )}
    </div>
  )
}
