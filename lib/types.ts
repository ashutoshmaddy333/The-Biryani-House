// Data models for the restaurant app

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: "biryani" | "chinese" | "appetizers" | "drinks" | "desserts"
  rating: number
  reviews: number
  preparationTime: number // in minutes
  isVegetarian: boolean
  spiceLevel: "mild" | "medium" | "hot"
  tags: string[]
}

export interface CartItem {
  id: string
  menuItem: MenuItem
  quantity: number
  specialInstructions?: string
  addons?: CartAddon[]
}

export interface CartAddon {
  id: string
  name: string
  price: number
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalPrice: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "out_for_delivery" | "delivered" | "cancelled"
  orderDate: Date
  estimatedDeliveryTime: Date
  deliveryAddress: string
  paymentMethod: "card" | "upi" | "cash"
  paymentStatus: "pending" | "completed" | "failed"
}

export interface Reservation {
  id: string
  userId: string
  date: Date
  time: string
  partySize: number
  specialRequests?: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
}

export interface User {
  id: string
  email: string
  name: string
  phone: string
  addresses: Address[]
  favoriteItems: string[]
  orders: Order[]
  loyaltyPoints: number
}

export interface Address {
  id: string
  label: string
  street: string
  city: string
  zipCode: string
  isDefault: boolean
}
