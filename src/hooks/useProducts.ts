import { useState, useCallback } from 'react'
import type { Product } from '../types'
import { loadProducts, saveProducts, generateId, generateSlug } from '../utils/products'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => loadProducts())

  const addProduct = useCallback((data: Omit<Product, 'id'>) => {
    const id = generateId()
    const newProduct: Product = { ...data, id }
    setProducts((prev) => {
      const updated = [...prev, newProduct]
      saveProducts(updated)
      return updated
    })
    return newProduct
  }, [])

  const updateProduct = useCallback((id: string, data: Partial<Product>) => {
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...data } : p))
      saveProducts(updated)
      return updated
    })
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id)
      saveProducts(updated)
      return updated
    })
  }, [])

  const toggleStatus = useCallback((id: string) => {
    setProducts((prev) => {
      const updated: Product[] = prev.map((p) =>
        p.id === id
          ? { ...p, status: (p.status === 'active' ? 'inactive' : 'active') as Product['status'] }
          : p
      )
      saveProducts(updated)
      return updated
    })
  }, [])

  const importProducts = useCallback((data: Product[]) => {
    saveProducts(data)
    setProducts(data)
  }, [])

  const exportProducts = useCallback(() => {
    return products
  }, [products])

  const createNewProduct = useCallback((): Omit<Product, 'id'> => {
    return {
      slug: generateSlug('new-product-' + Date.now()),
      name: '',
      category: 'Sofa',
      price: 0,
      model: { glbUrl: '' },
      dimensionsCm: { l: 0, w: 0, h: 0 },
      specs: [],
      description: '',
      cta: { whatsappNumber: '919876543210', phoneNumber: '+919876543210' },
      license: { type: 'CC0', attribution: '', sourceUrl: 'https://example.com' },
      status: 'active',
    }
  }, [])

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleStatus,
    importProducts,
    exportProducts,
    createNewProduct,
  }
}
