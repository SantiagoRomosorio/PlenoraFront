export interface Product {
  id: string
  sku: string
  name: string
  description: string | null
  price: number
  currency: string
  categoryId: string
  categoryName: string
  brandId: string
  brandName: string
  stockQuantity: number
  active: boolean
  createdAt: string
  updatedAt: string
}
