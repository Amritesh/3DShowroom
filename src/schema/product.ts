import { z } from 'zod'

export const CATEGORY_VALUES = [
  'Sofa',
  'Bed',
  'Wardrobe',
  'Fridge',
  'TV',
  'WashingMachine',
  'Chair',
  'Table',
] as const

export const ProductModelSchema = z.object({
  glbUrl: z.string().min(1, 'GLB URL is required'),
  posterUrl: z.string().optional(),
})

export const ProductDimensionsSchema = z.object({
  l: z.number().positive('Length must be positive'),
  w: z.number().positive('Width must be positive'),
  h: z.number().positive('Height must be positive'),
})

export const ProductCTASchema = z.object({
  whatsappNumber: z.string().min(10, 'WhatsApp number must be at least 10 digits'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
})

export const ProductLicenseSchema = z.object({
  type: z.string().min(1, 'License type is required'),
  attribution: z.string().min(1, 'Attribution is required'),
  sourceUrl: z.string().url('Source URL must be a valid URL'),
})

export const ProductSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  category: z.enum(CATEGORY_VALUES, { errorMap: () => ({ message: 'Invalid category' }) }),
  price: z.number().positive('Price must be positive'),
  mrp: z.number().positive().optional(),
  discount: z.number().min(0).max(100).optional(),
  model: ProductModelSchema,
  dimensionsCm: ProductDimensionsSchema,
  weight: z.number().positive().optional(),
  specs: z.array(z.string()).max(5, 'Maximum 5 specs allowed'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  cta: ProductCTASchema,
  license: ProductLicenseSchema,
  colorOptions: z.array(z.string()).optional(),
  status: z.enum(['active', 'inactive']),
})

export const ProductsArraySchema = z.array(ProductSchema)

export type ProductFormData = z.infer<typeof ProductSchema>
