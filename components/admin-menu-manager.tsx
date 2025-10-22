"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Edit2, Trash2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { menuItems } from "@/lib/menu-data"

export function AdminMenuManager() {
  const [items] = useState(menuItems.slice(0, 5))

  return (
    <div className="rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Menu Items</h3>
        <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-black/40 flex items-center justify-between"
          >
            <div className="flex-1">
              <p className="font-semibold text-white">{item.name}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                <span>₹{item.price}</span>
                <span className="flex items-center gap-1">
                  ⭐ {item.rating} ({item.reviews} reviews)
                </span>
                <span>{item.preparationTime}m</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" className="hover:bg-cyan-500/20 text-cyan-400">
                <Edit2 className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="hover:bg-red-500/20 text-red-400">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
