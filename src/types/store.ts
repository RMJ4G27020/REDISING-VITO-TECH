// Ecommerce store types

export interface Product {
  id: number
  name: string
  category: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  rating: number
  reviewCount: number
  badge?: string
  inStock: boolean
  stockCount: number
  features: string[]
  specifications: Record<string, string>
  brand: string
  sku: string
  discount?: number
}

export interface Category {
  id: string
  name: string
  description: string
  image: string
  productCount: number
  subcategories?: Category[]
}

export interface CartItem {
  product: Product
  quantity: number
  selectedOptions?: Record<string, string>
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  discountCode?: string
  discountAmount?: number
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  addresses: Address[]
  orderHistory: Order[]
}

export interface Address {
  id: string
  type: 'shipping' | 'billing'
  name: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

export interface Order {
  id: string
  orderNumber: string
  date: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: CartItem[]
  shippingAddress: Address
  billingAddress: Address
  subtotal: number
  shipping: number
  tax: number
  total: number
  trackingNumber?: string
}

export interface Review {
  id: string
  productId: number
  customerName: string
  rating: number
  title: string
  comment: string
  date: string
  verified: boolean
}

export interface FilterOptions {
  categories: string[]
  priceRange: [number, number]
  brands: string[]
  rating: number
  inStock: boolean
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'bestseller'
}

export interface StoreState {
  currentView: 'catalog' | 'product' | 'cart' | 'checkout' | 'account'
  selectedProduct?: Product
  cart: Cart
  categories: Category[]
  products: Product[]
  filters: FilterOptions
  searchQuery: string
  isLoading: boolean
  customer?: Customer
}