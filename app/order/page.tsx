"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FoodFilter, type FilterState } from "@/components/food-filter"
import { FoodCard } from "@/components/food-card"
import { menuItems } from "@/lib/menu-data"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function OrderPage() {
  const [filters, setFilters] = useState<FilterState>({
    category: null,
    spiceLevel: null,
    vegetarian: null,
    sortBy: "rating",
  })
  const [searchQuery, setSearchQuery] = useState("")

  const filteredItems = useMemo(() => {
    let items = menuItems

    // Apply category filter
    if (filters.category) {
      items = items.filter((item) => item.category === filters.category)
    }

    // Apply spice level filter
    if (filters.spiceLevel) {
      items = items.filter((item) => item.spiceLevel === filters.spiceLevel)
    }

    // Apply vegetarian filter
    if (filters.vegetarian !== null) {
      items = items.filter((item) => item.isVegetarian === filters.vegetarian)
    }

    // Apply search filter
    if (searchQuery) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply sorting
    switch (filters.sortBy) {
      case "rating":
        items.sort((a, b) => b.rating - a.rating)
        break
      case "price-low":
        items.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        items.sort((a, b) => b.price - a.price)
        break
      case "time":
        items.sort((a, b) => a.preparationTime - b.preparationTime)
        break
    }

    return items
  }, [filters, searchQuery])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              The Biryani House & Chinese
            </h1>
            <p className="text-xl text-gray-300">Order your favorite dishes online</p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors h-12 text-white placeholder:text-gray-500"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <FoodFilter onFilterChange={setFilters} />
            </motion.div>

            {/* Food Items Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-3"
            >
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <FoodCard item={item} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <p className="text-xl text-gray-400">No items found matching your filters</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
