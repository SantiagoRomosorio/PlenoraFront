export interface CartItem {
  id: string
  productId: string
  sku: string
  productName: string
  unitPrice: number
  currency: string
  quantity: number
  lineTotal: number
}

export interface Cart {
  id: string
  userId: string
  items: CartItem[]
  total: number
}

export interface CartItemInput {
  productId: string
  quantity: number
}
