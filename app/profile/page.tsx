"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useAuthStore } from "@/lib/auth-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { User, Mail, Phone, MapPin, Heart, LogOut, Plus, Trash2, Award, ShoppingBag, Calendar } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const router = useRouter()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const updateProfile = useAuthStore((state) => state.updateProfile)
  const addAddress = useAuthStore((state) => state.addAddress)
  const removeAddress = useAuthStore((state) => state.removeAddress)

  const [activeTab, setActiveTab] = useState<"profile" | "addresses" | "favorites" | "orders">("profile")
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  })
  const [newAddress, setNewAddress] = useState({
    label: "",
    street: "",
    city: "",
    zipCode: "",
  })
  const [showAddressForm, setShowAddressForm] = useState(false)

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold mb-4">Please log in to view your profile</h1>
            <Link href="/auth/login">
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none">
                Go to Login
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleSaveProfile = () => {
    updateProfile({
      name: editData.name,
      phone: editData.phone,
    })
    setIsEditing(false)
  }

  const handleAddAddress = () => {
    if (newAddress.label && newAddress.street && newAddress.city && newAddress.zipCode) {
      addAddress({
        id: `addr-${Date.now()}`,
        ...newAddress,
        isDefault: user.addresses.length === 0,
      })
      setNewAddress({ label: "", street: "", city: "", zipCode: "" })
      setShowAddressForm(false)
    }
  }

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "orders", label: "Orders", icon: ShoppingBag },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                My Profile
              </h1>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-red-500/30 hover:border-red-500/50 text-red-400 flex items-center gap-2 bg-transparent"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-cyan-400 bg-cyan-500/20 text-white"
                        : "border-cyan-500/30 bg-black/50 text-gray-400 hover:border-cyan-500/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Content */}
          <AnimatePresence mode="wait">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {/* Profile Info */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="bg-black/50 border-cyan-500/20 p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Personal Information</h2>
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-white">
                            Full Name
                          </Label>
                          <Input
                            id="name"
                            value={editData.name}
                            onChange={(e) => setEditData((prev) => ({ ...prev, name: e.target.value }))}
                            className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-white">
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            value={editData.phone}
                            onChange={(e) => setEditData((prev) => ({ ...prev, phone: e.target.value }))}
                            className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={handleSaveProfile}
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90"
                          >
                            Save Changes
                          </Button>
                          <Button
                            onClick={() => setIsEditing(false)}
                            variant="outline"
                            className="border-cyan-500/30 hover:border-cyan-500/50 text-white bg-transparent"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <User className="w-5 h-5 text-cyan-400" />
                          <div>
                            <p className="text-gray-400 text-sm">Name</p>
                            <p className="text-white font-semibold">{user.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-cyan-400" />
                          <div>
                            <p className="text-gray-400 text-sm">Email</p>
                            <p className="text-white font-semibold">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-cyan-400" />
                          <div>
                            <p className="text-gray-400 text-sm">Phone</p>
                            <p className="text-white font-semibold">{user.phone}</p>
                          </div>
                        </div>
                        <Button
                          onClick={() => setIsEditing(true)}
                          className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 mt-4"
                        >
                          Edit Profile
                        </Button>
                      </div>
                    )}
                  </Card>
                </div>

                {/* Stats */}
                <div className="space-y-4">
                  <Card className="bg-black/50 border-cyan-500/20 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Award className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-gray-400 text-sm">Loyalty Points</p>
                        <p className="text-3xl font-bold text-cyan-400">{user.loyaltyPoints}</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="bg-black/50 border-cyan-500/20 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <ShoppingBag className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-gray-400 text-sm">Total Orders</p>
                        <p className="text-3xl font-bold text-cyan-400">{user.totalOrders}</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="bg-black/50 border-cyan-500/20 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-gray-400 text-sm">Member Since</p>
                        <p className="text-white font-semibold">{user.memberSince.toLocaleDateString()}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Saved Addresses</h2>
                  <Button
                    onClick={() => setShowAddressForm(!showAddressForm)}
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Address
                  </Button>
                </div>

                {showAddressForm && (
                  <Card className="bg-black/50 border-cyan-500/20 p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Label (e.g., Home, Office)"
                        value={newAddress.label}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, label: e.target.value }))}
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                      <Input
                        placeholder="Street Address"
                        value={newAddress.street}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, street: e.target.value }))}
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                      <Input
                        placeholder="City"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, city: e.target.value }))}
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                      <Input
                        placeholder="Zip Code"
                        value={newAddress.zipCode}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, zipCode: e.target.value }))}
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleAddAddress}
                        className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90"
                      >
                        Save Address
                      </Button>
                      <Button
                        onClick={() => setShowAddressForm(false)}
                        variant="outline"
                        className="border-cyan-500/30 hover:border-cyan-500/50 text-white bg-transparent"
                      >
                        Cancel
                      </Button>
                    </div>
                  </Card>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.addresses.map((address) => (
                    <Card key={address.id} className="bg-black/50 border-cyan-500/20 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-semibold text-white">{address.label}</h3>
                        <Button
                          onClick={() => removeAddress(address.id)}
                          variant="ghost"
                          size="sm"
                          className="hover:bg-red-500/20 text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-gray-300">{address.street}</p>
                      <p className="text-gray-300">
                        {address.city}, {address.zipCode}
                      </p>
                      {address.isDefault && <p className="text-cyan-400 text-sm mt-2">Default Address</p>}
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Favorites Tab */}
            {activeTab === "favorites" && (
              <motion.div
                key="favorites"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="bg-black/50 border-cyan-500/20 p-8 text-center">
                  <Heart className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">
                    {user.favoriteItems.length === 0
                      ? "No favorite items yet. Start adding your favorites!"
                      : `You have ${user.favoriteItems.length} favorite items`}
                  </p>
                </Card>
              </motion.div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="bg-black/50 border-cyan-500/20 p-8 text-center">
                  <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">
                    {user.totalOrders === 0
                      ? "No orders yet. Start ordering from our menu!"
                      : `You have ${user.totalOrders} orders`}
                  </p>
                  <Link href="/order" className="inline-block mt-4">
                    <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90">
                      Order Now
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  )
}
