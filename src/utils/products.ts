import type { Product, ProductCategory } from '../types'
import { ProductsArraySchema } from '../schema/product'
import seedData from '../data/products.json'

const STORAGE_KEY = 'showroom_products'

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      const result = ProductsArraySchema.safeParse(parsed)
      if (result.success) return result.data as Product[]
    }
  } catch {
    // Fall through to seed data
  }
  // Always validate seed data
  const result = ProductsArraySchema.safeParse(seedData)
  if (result.success) return result.data as Product[]
  console.error('Seed data validation failed', result.error)
  return []
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function resetToSeedData(): Product[] {
  localStorage.removeItem(STORAGE_KEY)
  return loadProducts()
}

export function filterProducts(
  products: Product[],
  query: string,
  category: ProductCategory | 'All',
  priceMin: number,
  priceMax: number
): Product[] {
  return products.filter((p) => {
    if (p.status !== 'active') return false
    if (category !== 'All' && p.category !== category) return false
    if (p.price < priceMin || p.price > priceMax) return false
    if (query) {
      const q = query.toLowerCase()
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) {
        return false
      }
    }
    return true
  })
}

export function getSimilarProducts(products: Product[], current: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== current.id && p.category === current.category && p.status === 'active')
    .slice(0, limit)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function calcDiscount(price: number, mrp: number): number {
  return Math.round(((mrp - price) / mrp) * 100)
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}
