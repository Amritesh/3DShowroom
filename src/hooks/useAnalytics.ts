import { useState, useCallback } from 'react'
import type { AnalyticsSummary } from '../types'
import {
  getAnalytics,
  trackView,
  trackWhatsAppClick,
  trackCallClick,
  trackDeliveryEstimate,
  clearAnalytics,
} from '../utils/analytics'

export function useAnalytics() {
  const [analytics, setAnalytics] = useState<AnalyticsSummary>(() => getAnalytics())

  const refresh = useCallback(() => {
    setAnalytics(getAnalytics())
  }, [])

  const recordView = useCallback((productId: string) => {
    trackView(productId)
  }, [])

  const recordWhatsApp = useCallback((productId: string) => {
    trackWhatsAppClick(productId)
    setAnalytics(getAnalytics())
  }, [])

  const recordCall = useCallback((productId: string) => {
    trackCallClick(productId)
    setAnalytics(getAnalytics())
  }, [])

  const recordDelivery = useCallback((productId: string) => {
    trackDeliveryEstimate(productId)
    setAnalytics(getAnalytics())
  }, [])

  const reset = useCallback(() => {
    clearAnalytics()
    setAnalytics({})
  }, [])

  return {
    analytics,
    refresh,
    recordView,
    recordWhatsApp,
    recordCall,
    recordDelivery,
    reset,
  }
}
