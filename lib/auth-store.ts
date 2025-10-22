import { create } from "zustand"

export interface UserProfile {
  id: string
  email: string
  name: string
  phone: string
  avatar?: string
  addresses: Address[]
  favoriteItems: string[]
  loyaltyPoints: number
  totalOrders: number
  memberSince: Date
}

export interface Address {
  id: string
  label: string
  street: string
  city: string
  zipCode: string
  isDefault: boolean
}

interface AuthStore {
  user: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  updateProfile: (profile: Partial<UserProfile>) => void
  addAddress: (address: Address) => void
  removeAddress: (addressId: string) => void
  addFavorite: (itemId: string) => void
  removeFavorite: (itemId: string) => void
  addLoyaltyPoints: (points: number) => void
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true })
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockUser: UserProfile = {
        id: `user-${Date.now()}`,
        email,
        name: email.split("@")[0],
        phone: "+91 9876543210",
        addresses: [
          {
            id: "addr-1",
            label: "Home",
            street: "123 Main Street",
            city: "Mumbai",
            zipCode: "400001",
            isDefault: true,
          },
        ],
        favoriteItems: [],
        loyaltyPoints: 250,
        totalOrders: 5,
        memberSince: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      }

      set({ user: mockUser, isAuthenticated: true })
    } finally {
      set({ isLoading: false })
    }
  },

  signup: async (email: string, password: string, name: string) => {
    set({ isLoading: true })
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const newUser: UserProfile = {
        id: `user-${Date.now()}`,
        email,
        name,
        phone: "",
        addresses: [],
        favoriteItems: [],
        loyaltyPoints: 100,
        totalOrders: 0,
        memberSince: new Date(),
      }

      set({ user: newUser, isAuthenticated: true })
    } finally {
      set({ isLoading: false })
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
  },

  updateProfile: (profile: Partial<UserProfile>) => {
    const user = get().user
    if (user) {
      set({ user: { ...user, ...profile } })
    }
  },

  addAddress: (address: Address) => {
    const user = get().user
    if (user) {
      set({
        user: {
          ...user,
          addresses: [...user.addresses, address],
        },
      })
    }
  },

  removeAddress: (addressId: string) => {
    const user = get().user
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.filter((addr) => addr.id !== addressId),
        },
      })
    }
  },

  addFavorite: (itemId: string) => {
    const user = get().user
    if (user && !user.favoriteItems.includes(itemId)) {
      set({
        user: {
          ...user,
          favoriteItems: [...user.favoriteItems, itemId],
        },
      })
    }
  },

  removeFavorite: (itemId: string) => {
    const user = get().user
    if (user) {
      set({
        user: {
          ...user,
          favoriteItems: user.favoriteItems.filter((id) => id !== itemId),
        },
      })
    }
  },

  addLoyaltyPoints: (points: number) => {
    const user = get().user
    if (user) {
      set({
        user: {
          ...user,
          loyaltyPoints: user.loyaltyPoints + points,
        },
      })
    }
  },
}))
