import type { AnalyticsSummary, ProductAnalytics } from '../types'

const ANALYTICS_KEY = 'showroom_analytics'

export function getAnalytics(): AnalyticsSummary {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY)
    return raw ? (JSON.parse(raw) as AnalyticsSummary) : {}
  } catch {
    return {}
  }
}

function saveAnalytics(data: AnalyticsSummary): void {
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data))
}

function ensureProduct(data: AnalyticsSummary, productId: string): ProductAnalytics {
  if (!data[productId]) {
    data[productId] = { views: 0, whatsappClicks: 0, callClicks: 0, deliveryEstimates: 0 }
  }
  return data[productId]
}

export function trackView(productId: string): void {
  const data = getAnalytics()
  ensureProduct(data, productId).views++
  saveAnalytics(data)
}

export function trackWhatsAppClick(productId: string): void {
  const data = getAnalytics()
  ensureProduct(data, productId).whatsappClicks++
  saveAnalytics(data)
}

export function trackCallClick(productId: string): void {
  const data = getAnalytics()
  ensureProduct(data, productId).callClicks++
  saveAnalytics(data)
}

export function trackDeliveryEstimate(productId: string): void {
  const data = getAnalytics()
  ensureProduct(data, productId).deliveryEstimates++
  saveAnalytics(data)
}

export function clearAnalytics(): void {
  localStorage.removeItem(ANALYTICS_KEY)
}

export function getTotalEvents(analytics: AnalyticsSummary): number {
  return Object.values(analytics).reduce(
    (sum, p) => sum + p.views + p.whatsappClicks + p.callClicks + p.deliveryEstimates,
    0
  )
}
