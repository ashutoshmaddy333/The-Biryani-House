"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { QuantitySelector } from "@/components/quantity-selector"
import { useCartStore } from "@/lib/cart-store"
import { menuItems } from "@/lib/menu-data"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Star, Clock, Flame, Heart, Share2, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function FoodDetailPage() {
  const params = useParams()
  const itemId = params.id as string
  const item = menuItems.find((m) => m.id === itemId)

  const [quantity, setQuantity] = useState(1)
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const { toast } = useToast()

  if (!item) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold mb-4">Item not found</h1>
            <Link href="/order">
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none">
                Back to Menu
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = async () => {
    setIsAdding(true)
    try {
      addItem(item, quantity, specialInstructions)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
      }, 2000)
      toast({
        title: "Added to cart",
        description: `${quantity}x ${item.name} added successfully`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      })
    } finally {
      setIsAdding(false)
    }
  }

  const spiceLevelColor = {
    mild: "text-green-400",
    medium: "text-yellow-400",
    hot: "text-red-400",
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
            <Link href="/order" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              ← Back to Menu
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Section */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="relative h-96 lg:h-full min-h-96 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-2xl overflow-hidden border border-cyan-500/20">
                <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="bg-black/50 backdrop-blur-md hover:bg-black/70 text-white border border-cyan-500/20"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-black/50 backdrop-blur-md hover:bg-black/70 text-white border border-cyan-500/20"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Details Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Title */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                  {item.name}
                </h1>
                <p className="text-xl text-gray-300">{item.description}</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 py-4 border-y border-cyan-500/20">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <div>
                    <div className="text-white font-semibold">{item.rating}</div>
                    <div className="text-sm text-gray-500">{item.reviews} reviews</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="text-white font-semibold">{item.preparationTime} mins</div>
                    <div className="text-sm text-gray-500">Prep time</div>
                  </div>
                </div>
                <div className={`flex items-center gap-2 ${spiceLevelColor[item.spiceLevel]}`}>
                  <Flame className="w-5 h-5" />
                  <div>
                    <div className="font-semibold capitalize">{item.spiceLevel}</div>
                    <div className="text-sm text-gray-500">Spice level</div>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="text-5xl font-bold text-cyan-400">₹{item.price}</div>

              {/* Special Instructions */}
              <div className="space-y-2">
                <Label htmlFor="instructions" className="text-white text-lg">
                  Special Instructions
                </Label>
                <Input
                  id="instructions"
                  placeholder="e.g., Extra spicy, No onions, etc."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white placeholder:text-gray-500 h-12"
                />
              </div>

              {/* Quantity Selector */}
              <div className="space-y-2">
                <Label className="text-white text-lg">Quantity</Label>
                <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
              </div>

              {/* Total Price */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-black/50 border border-cyan-500/20 rounded-xl p-6 flex justify-between items-center"
              >
                <span className="text-gray-300 text-lg">Total Price:</span>
                <span className="text-3xl font-bold text-cyan-400">₹{(item.price * quantity).toFixed(2)}</span>
              </motion.div>

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                disabled={isAdding || showSuccess}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold"
              >
                {showSuccess ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    Added to Cart!
                  </motion.div>
                ) : isAdding ? (
                  "Adding..."
                ) : (
                  "Add to Cart"
                )}
              </Button>

              {/* Additional Info */}
              <div className="bg-black/50 border border-cyan-500/20 rounded-xl p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Category:</span>
                  <span className="text-white capitalize">{item.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{item.isVegetarian ? "Vegetarian" : "Non-Vegetarian"}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
