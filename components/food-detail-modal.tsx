"use client"

import { useState } from "react"
import type { MenuItem } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QuantitySelector } from "@/components/quantity-selector"
import { useCartStore } from "@/lib/cart-store"
import { motion, AnimatePresence } from "framer-motion"
import { X, Star, Clock, Flame, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface FoodDetailModalProps {
  item: MenuItem
  isOpen: boolean
  onClose: () => void
}

export function FoodDetailModal({ item, isOpen, onClose }: FoodDetailModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const { toast } = useToast()

  const handleAddToCart = async () => {
    setIsAdding(true)
    try {
      addItem(item, quantity, specialInstructions)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        onClose()
      }, 1500)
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
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-black border border-cyan-500/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <div className="sticky top-0 flex justify-end p-4 bg-black/50 backdrop-blur-md border-b border-cyan-500/20 z-10">
                <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-cyan-500/20 text-cyan-400">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-6 space-y-6">
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative h-64 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-xl overflow-hidden"
                >
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                </motion.div>

                {/* Title and Basic Info */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <h2 className="text-3xl font-bold text-white mb-2">{item.name}</h2>
                  <p className="text-gray-300 text-lg mb-4">{item.description}</p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-white font-semibold">{item.rating}</span>
                      <span className="text-gray-500">({item.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Clock className="w-5 h-5" />
                      <span>{item.preparationTime} mins</span>
                    </div>
                    <div className={`flex items-center gap-2 ${spiceLevelColor[item.spiceLevel]}`}>
                      <Flame className="w-5 h-5" />
                      <span className="capitalize">{item.spiceLevel}</span>
                    </div>
                  </div>
                </motion.div>

                {/* Price */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl font-bold text-cyan-400"
                >
                  ₹{item.price}
                </motion.div>

                {/* Special Instructions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-2"
                >
                  <Label htmlFor="instructions" className="text-white">
                    Special Instructions (Optional)
                  </Label>
                  <Input
                    id="instructions"
                    placeholder="e.g., Extra spicy, No onions, etc."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white placeholder:text-gray-500"
                  />
                </motion.div>

                {/* Quantity Selector */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-2"
                >
                  <Label className="text-white">Quantity</Label>
                  <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
                </motion.div>

                {/* Total Price */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-black/50 border border-cyan-500/20 rounded-lg p-4 flex justify-between items-center"
                >
                  <span className="text-gray-300">Total:</span>
                  <span className="text-2xl font-bold text-cyan-400">₹{(item.price * quantity).toFixed(2)}</span>
                </motion.div>

                {/* Add to Cart Button */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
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
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
