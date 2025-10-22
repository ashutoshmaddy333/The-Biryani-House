"use client"

import { Button } from "@/components/ui/button"
import { Minus, Plus } from "lucide-react"
import { motion } from "framer-motion"

interface QuantitySelectorProps {
  quantity: number
  onQuantityChange: (quantity: number) => void
  maxQuantity?: number
}

export function QuantitySelector({ quantity, onQuantityChange, maxQuantity = 10 }: QuantitySelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-4 bg-black/50 border border-cyan-500/20 rounded-lg p-3 w-fit"
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
        className="hover:bg-cyan-500/20 text-cyan-400"
      >
        <Minus className="w-4 h-4" />
      </Button>
      <span className="text-white font-semibold min-w-8 text-center">{quantity}</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onQuantityChange(Math.min(maxQuantity, quantity + 1))}
        className="hover:bg-cyan-500/20 text-cyan-400"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </motion.div>
  )
}
