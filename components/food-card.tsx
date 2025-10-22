"use client"

import { useState } from "react"
import type { MenuItem } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FoodDetailModal } from "@/components/food-detail-modal"
import { Star, Clock, Flame } from "lucide-react"
import { motion } from "framer-motion"

interface FoodCardProps {
  item: MenuItem
}

export function FoodCard({ item }: FoodCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const spiceLevelColor = {
    mild: "text-green-400",
    medium: "text-yellow-400",
    hot: "text-red-400",
  }

  return (
    <>
      <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
        <Card className="bg-black/50 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden cursor-pointer h-full flex flex-col">
          {/* Image */}
          <div
            className="relative h-48 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 overflow-hidden"
            onClick={() => setIsModalOpen(true)}
          >
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            />
            {item.isVegetarian && (
              <Badge className="absolute top-2 right-2 bg-green-500/80 text-white border-none">Veg</Badge>
            )}
          </div>

          {/* Content */}
          <div className="p-4 flex-1 flex flex-col">
            <h3
              className="text-lg font-semibold text-white mb-1 line-clamp-2 cursor-pointer hover:text-cyan-400 transition-colors"
              onClick={() => setIsModalOpen(true)}
            >
              {item.name}
            </h3>
            <p className="text-sm text-gray-400 mb-3 line-clamp-2">{item.description}</p>

            {/* Rating and Time */}
            <div className="flex items-center justify-between mb-3 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-white font-semibold">{item.rating}</span>
                <span className="text-gray-500">({item.reviews})</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{item.preparationTime}m</span>
              </div>
            </div>

            {/* Spice Level and Tags */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <div className={`flex items-center gap-1 ${spiceLevelColor[item.spiceLevel]}`}>
                <Flame className="w-4 h-4" />
                <span className="text-xs capitalize">{item.spiceLevel}</span>
              </div>
              {item.tags.slice(0, 1).map((tag) => (
                <Badge key={tag} variant="outline" className="border-purple-500/50 text-purple-400 text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Price and Button */}
            <div className="flex items-center justify-between mt-auto">
              <span className="text-xl font-bold text-cyan-400">₹{item.price}</span>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity text-sm"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Modal */}
      <FoodDetailModal item={item} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
