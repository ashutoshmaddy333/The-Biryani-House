import { create } from "zustand"
import type { CartItem, MenuItem } from "./types"

interface CartStore {
  items: CartItem[]
  addItem: (menuItem: MenuItem, quantity: number, specialInstructions?: string) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (menuItem, quantity, specialInstructions) =>
    set((state) => {
      const existingItem = state.items.find((item) => item.menuItem.id === menuItem.id)
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.menuItem.id === menuItem.id ? { ...item, quantity: item.quantity + quantity } : item,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: `${menuItem.id}-${Date.now()}`,
            menuItem,
            quantity,
            specialInstructions,
          },
        ],
      }
    }),
  removeItem: (itemId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    })),
  updateQuantity: (itemId, quantity) =>
    set((state) => ({
      items: state.items.map((item) => (item.id === itemId ? { ...item, quantity } : item)),
    })),
  clearCart: () => set({ items: [] }),
  getTotalPrice: () => {
    const state = get()
    return state.items.reduce((total, item) => total + item.menuItem.price * item.quantity, 0)
  },
  getTotalItems: () => {
    const state = get()
    return state.items.reduce((total, item) => total + item.quantity, 0)
  },
}))
