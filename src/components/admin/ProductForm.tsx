import { useState } from 'react'
import type { Product } from '../../types'
import { CATEGORIES, CATEGORY_LABELS } from '../../types'
import { ProductSchema } from '../../schema/product'
import { generateSlug } from '../../utils/products'

interface ProductFormProps {
  initial: Product
  onSave: (data: Product) => void
  onCancel: () => void
  isNew?: boolean
}

type FormErrors = Partial<Record<string, string>>

export default function ProductForm({ initial, onSave, onCancel, isNew = false }: ProductFormProps) {
  const [form, setForm] = useState<Product>({ ...initial })
  const [errors, setErrors] = useState<FormErrors>({})
  const [specsInput, setSpecsInput] = useState(initial.specs.join('\n'))

  const set = <K extends keyof Product>(key: K, value: Product[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const handleNameChange = (name: string) => {
    set('name', name)
    if (isNew) set('slug', generateSlug(name))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const specsArr = specsInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5)

    const data = { ...form, specs: specsArr }
    const result = ProductSchema.safeParse(data)
    if (!result.success) {
      const errs: FormErrors = {}
      result.error.errors.forEach((err) => {
        const path = err.path.join('.')
        errs[path] = err.message
      })
      setErrors(errs)
      return
    }
    onSave(result.data as Product)
  }

  const inputCls = (field: string) =>
    `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-300'
    }`

  const Err = ({ field }: { field: string }) =>
    errors[field] ? <p className="text-red-500 text-xs mt-0.5">{errors[field]}</p> : null

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
        <h2 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Basic Info</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Product Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className={inputCls('name')}
              placeholder="Modern 3-Seater Sofa"
            />
            <Err field="name" />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Slug *</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => set('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
              className={inputCls('slug')}
              placeholder="modern-3-seater-sofa"
            />
            <Err field="slug" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Category *</label>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value as Product['category'])}
              className={inputCls('category')}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Price (₹) *</label>
            <input
              type="number"
              value={form.price || ''}
              onChange={(e) => set('price', parseFloat(e.target.value) || 0)}
              className={inputCls('price')}
              placeholder="18999"
              min={0}
            />
            <Err field="price" />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">MRP (₹)</label>
            <input
              type="number"
              value={form.mrp || ''}
              onChange={(e) => set('mrp', parseFloat(e.target.value) || undefined)}
              className={inputCls('mrp')}
              placeholder="24999"
              min={0}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => set('status', e.target.value as 'active' | 'inactive')}
              className={inputCls('status')}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Description *</label>
          <textarea
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            className={`${inputCls('description')} resize-none`}
            rows={3}
            placeholder="A short product description..."
          />
          <Err field="description" />
        </div>
      </div>

      {/* 3D Model */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
        <h2 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">3D Model</h2>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">GLB URL *</label>
          <input
            type="url"
            value={form.model.glbUrl}
            onChange={(e) => set('model', { ...form.model, glbUrl: e.target.value })}
            className={inputCls('model.glbUrl')}
            placeholder="https://... or /models/product.glb"
          />
          <Err field="model.glbUrl" />
          <p className="text-xs text-gray-400 mt-0.5">Supports remote URLs or local /public paths</p>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Poster Image URL</label>
          <input
            type="url"
            value={form.model.posterUrl || ''}
            onChange={(e) => set('model', { ...form.model, posterUrl: e.target.value || undefined })}
            className={inputCls('model.posterUrl')}
            placeholder="https://... (shown before 3D loads)"
          />
        </div>
      </div>

      {/* Dimensions */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
        <h2 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Dimensions & Specs</h2>
        <div className="grid grid-cols-3 gap-4">
          {(['l', 'w', 'h'] as const).map((dim) => (
            <div key={dim}>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {dim === 'l' ? 'Length (cm)' : dim === 'w' ? 'Width (cm)' : 'Height (cm)'} *
              </label>
              <input
                type="number"
                value={form.dimensionsCm[dim] || ''}
                onChange={(e) =>
                  set('dimensionsCm', { ...form.dimensionsCm, [dim]: parseFloat(e.target.value) || 0 })
                }
                className={inputCls(`dimensionsCm.${dim}`)}
                placeholder="0"
                min={0}
              />
              <Err field={`dimensionsCm.${dim}`} />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Specs (1 per line, max 5)
          </label>
          <textarea
            value={specsInput}
            onChange={(e) => setSpecsInput(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none"
            rows={5}
            placeholder="High-density foam cushions&#10;Solid wood frame&#10;..."
          />
          <p className="text-xs text-gray-400">
            {specsInput.split('\n').filter(Boolean).length} / 5 specs
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Color Options (comma-separated)
          </label>
          <input
            type="text"
            value={(form.colorOptions || []).join(', ')}
            onChange={(e) =>
              set('colorOptions', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))
            }
            className={inputCls('colorOptions')}
            placeholder="Beige, Grey, Navy Blue"
          />
        </div>
      </div>

      {/* CTA & Contact */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
        <h2 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Contact & CTA</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">WhatsApp Number *</label>
            <input
              type="text"
              value={form.cta.whatsappNumber}
              onChange={(e) => set('cta', { ...form.cta, whatsappNumber: e.target.value })}
              className={inputCls('cta.whatsappNumber')}
              placeholder="919876543210"
            />
            <p className="text-xs text-gray-400">Country code + number, no spaces</p>
            <Err field="cta.whatsappNumber" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number *</label>
            <input
              type="text"
              value={form.cta.phoneNumber}
              onChange={(e) => set('cta', { ...form.cta, phoneNumber: e.target.value })}
              className={inputCls('cta.phoneNumber')}
              placeholder="+919876543210"
            />
            <Err field="cta.phoneNumber" />
          </div>
        </div>
      </div>

      {/* License */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
        <h2 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">3D Model License</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">License Type *</label>
            <select
              value={form.license.type}
              onChange={(e) => set('license', { ...form.license, type: e.target.value })}
              className={inputCls('license.type')}
            >
              <option value="CC0">CC0 (Public Domain)</option>
              <option value="CC BY 4.0">CC BY 4.0</option>
              <option value="CC BY-SA 4.0">CC BY-SA 4.0</option>
              <option value="CC BY-NC 4.0">CC BY-NC 4.0</option>
              <option value="Royalty-Free">Royalty-Free</option>
              <option value="Proprietary">Proprietary</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Source URL *</label>
            <input
              type="url"
              value={form.license.sourceUrl}
              onChange={(e) => set('license', { ...form.license, sourceUrl: e.target.value })}
              className={inputCls('license.sourceUrl')}
              placeholder="https://github.com/..."
            />
            <Err field="license.sourceUrl" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Attribution Text *</label>
          <input
            type="text"
            value={form.license.attribution}
            onChange={(e) => set('license', { ...form.license, attribution: e.target.value })}
            className={inputCls('license.attribution')}
            placeholder="Model name by Author, CC0 via Source"
          />
          <Err field="license.attribution" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          {isNew ? 'Create Product' : 'Save Changes'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
