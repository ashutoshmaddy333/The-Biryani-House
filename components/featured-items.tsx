"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Star, Clock, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { menuItems } from "@/lib/menu-data"
import { useCartStore } from "@/lib/cart-store"

export function FeaturedItems() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const addItem = useCartStore((state) => state.addItem)

  // Get top-rated items
  const featuredItems = menuItems.slice(0, 6)

  const handleAddToCart = (item: (typeof menuItems)[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
      specialInstructions: "",
    })
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black via-black/95 to-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            Featured Dishes
          </h2>
          <p className="text-gray-400 text-lg">Discover our most loved and highest-rated dishes</p>
        </motion.div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative"
            >
              <div className="relative h-80 rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-black/40 backdrop-blur-sm">
                {/* Image */}
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {item.isVegetarian ? "Veg" : "Non-Veg"}
                </div>

                {/* Rating */}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold text-white">{item.rating}</span>
                </div>

                {/* Content - visible on hover */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={hoveredId === item.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex flex-col justify-end p-6 z-10"
                >
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{item.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold text-cyan-400">₹{item.price}</span>
                      <div className="flex items-center gap-1 text-gray-300 text-sm">
                        <Clock className="w-4 h-4" />
                        {item.preparationTime}m
                      </div>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(item)}
                      size="sm"
                      className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              </div>

              {/* Card Info - visible normally */}
              <div className="mt-4 group-hover:hidden">
                <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-semibold">₹{item.price}</span>
                  <div className="flex items-center gap-1 text-gray-400 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {item.rating}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/order">
            <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 px-8 py-6 text-lg">
              View Full Menu
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
