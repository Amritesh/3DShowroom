export type ProductCategory =
  | 'Sofa'
  | 'Bed'
  | 'Wardrobe'
  | 'Fridge'
  | 'TV'
  | 'WashingMachine'
  | 'Chair'
  | 'Table'

export type ProductStatus = 'active' | 'inactive'

export interface ProductModel {
  glbUrl: string
  posterUrl?: string
}

export interface ProductDimensions {
  l: number
  w: number
  h: number
}

export interface ProductCTA {
  whatsappNumber: string
  phoneNumber: string
}

export interface ProductLicense {
  type: string
  attribution: string
  sourceUrl: string
}

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  price: number
  mrp?: number
  discount?: number
  model: ProductModel
  dimensionsCm: ProductDimensions
  weight?: number
  specs: string[]
  description: string
  cta: ProductCTA
  license: ProductLicense
  colorOptions?: string[]
  status: ProductStatus
}

export interface AnalyticsEvent {
  productId: string
  eventType: 'view' | 'whatsapp_click' | 'call_click' | 'delivery_estimate'
  timestamp: number
}

export interface ProductAnalytics {
  views: number
  whatsappClicks: number
  callClicks: number
  deliveryEstimates: number
}

export interface AnalyticsSummary {
  [productId: string]: ProductAnalytics
}

export interface DeliveryEstimate {
  pincode: string
  floor: number
  hasLift: boolean
}

export interface DeliveryResult {
  days: string
  charge: string
  note: string
}

export const CATEGORIES: ProductCategory[] = [
  'Sofa',
  'Chair',
  'Bed',
  'Wardrobe',
  'Table',
  'TV',
  'Fridge',
  'WashingMachine',
]

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  Sofa: 'Sofa',
  Chair: 'Chair',
  Bed: 'Bed',
  Wardrobe: 'Wardrobe',
  Table: 'Table',
  TV: 'TV',
  Fridge: 'Fridge',
  WashingMachine: 'Washing Machine',
}

export const PRICE_BUCKETS = [
  { label: 'Under ₹15,000', min: 0, max: 15000 },
  { label: '₹15,000 – ₹40,000', min: 15000, max: 40000 },
  { label: 'Above ₹40,000', min: 40000, max: Infinity },
]
