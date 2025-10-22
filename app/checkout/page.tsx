"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useCartStore } from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ArrowLeft, MapPin, Phone, Clock } from "lucide-react"
import Link from "next/link"

export default function CheckoutPage() {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)
  const clearCart = useCartStore((state) => state.clearCart)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    deliveryType: "delivery",
    paymentMethod: "card",
    promoCode: "",
  })

  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const subtotal = getTotalPrice()
  const delivery = formData.deliveryType === "delivery" ? 50 : 0
  const tax = subtotal * 0.05
  const discount = appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0
  const total = subtotal + delivery + tax - discount

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleApplyPromo = () => {
    if (formData.promoCode === "BIRYANI20") {
      setAppliedPromo({ code: "BIRYANI20", discount: 20 })
    } else if (formData.promoCode === "WELCOME10") {
      setAppliedPromo({ code: "WELCOME10", discount: 10 })
    }
  }

  const handleCheckout = async () => {
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      alert("Please fill in all required fields")
      return
    }

    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      const finalTotal = subtotal + delivery + tax - discount
      router.push(`/payment?amount=${finalTotal.toFixed(2)}&orderId=ORD-${Date.now()}`)
    }, 1000)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
            <Link href="/order">
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <Link
              href="/order"
              className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Menu
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Checkout
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Delivery Type */}
              <Card className="bg-black/50 border-cyan-500/20 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Delivery Type</h2>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryType"
                      value="delivery"
                      checked={formData.deliveryType === "delivery"}
                      onChange={(e) => handleSelectChange("deliveryType", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-white">Home Delivery</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryType"
                      value="pickup"
                      checked={formData.deliveryType === "pickup"}
                      onChange={(e) => handleSelectChange("deliveryType", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-white">Pickup</span>
                  </label>
                </div>
              </Card>

              {/* Delivery Address */}
              {formData.deliveryType === "delivery" && (
                <Card className="bg-black/50 border-cyan-500/20 p-6 space-y-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    Delivery Address
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-white">
                        Street Address *
                      </Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your address"
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-white">
                        City *
                      </Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Enter your city"
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode" className="text-white">
                        Zip Code *
                      </Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        placeholder="Enter zip code"
                        className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                      />
                    </div>
                  </div>
                </Card>
              )}

              {/* Contact Information */}
              <Card className="bg-black/50 border-cyan-500/20 p-6 space-y-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-white">
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="email" className="text-white">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                    />
                  </div>
                </div>
              </Card>

              {/* Promo Code */}
              <Card className="bg-black/50 border-cyan-500/20 p-6 space-y-4">
                <h2 className="text-xl font-bold text-white">Promo Code</h2>
                <div className="flex gap-2">
                  <Input
                    name="promoCode"
                    value={formData.promoCode}
                    onChange={handleInputChange}
                    placeholder="Enter promo code (BIRYANI20, WELCOME10)"
                    className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white flex-1"
                  />
                  <Button
                    onClick={handleApplyPromo}
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90"
                  >
                    Apply
                  </Button>
                </div>
                {appliedPromo && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-500/20 border border-green-500/50 rounded-lg p-3 text-green-400"
                  >
                    Promo code {appliedPromo.code} applied! {appliedPromo.discount}% discount
                  </motion.div>
                )}
              </Card>

              {/* Payment Method */}
              <Card className="bg-black/50 border-cyan-500/20 p-6 space-y-4">
                <h2 className="text-xl font-bold text-white">Payment Method</h2>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={(e) => handleSelectChange("paymentMethod", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-white">Credit/Debit Card</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={(e) => handleSelectChange("paymentMethod", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-white">UPI</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === "cash"}
                      onChange={(e) => handleSelectChange("paymentMethod", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-white">Cash on Delivery</span>
                  </label>
                </div>
              </Card>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <Card className="bg-black/50 border-cyan-500/20 p-6 sticky top-24 space-y-6">
                <h2 className="text-xl font-bold text-white">Order Summary</h2>

                {/* Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        {item.quantity}x {item.menuItem.name}
                      </span>
                      <span className="text-white font-semibold">
                        ₹{(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-cyan-500/20 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount ({appliedPromo?.discount}%):</span>
                      <span>-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-400">
                    <span>Delivery:</span>
                    <span>₹{delivery.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Tax (5%):</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-cyan-500/20 pt-2 flex justify-between text-white font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-cyan-400">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 flex items-start gap-2">
                  <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-gray-300">
                    <p className="font-semibold text-white">Estimated Delivery</p>
                    <p>30-45 minutes</p>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold"
                >
                  {isProcessing ? "Processing..." : "Place Order"}
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
