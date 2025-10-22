"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface FoodFilterProps {
  onFilterChange: (filters: FilterState) => void
}

export interface FilterState {
  category: string | null
  spiceLevel: string | null
  vegetarian: boolean | null
  sortBy: "rating" | "price-low" | "price-high" | "time"
}

const categories = [
  { id: "all", label: "All Items" },
  { id: "biryani", label: "Biryani" },
  { id: "chinese", label: "Chinese" },
  { id: "appetizers", label: "Appetizers" },
  { id: "drinks", label: "Drinks" },
  { id: "desserts", label: "Desserts" },
]

const spiceLevels = [
  { id: "all", label: "All Spice Levels" },
  { id: "mild", label: "Mild" },
  { id: "medium", label: "Medium" },
  { id: "hot", label: "Hot" },
]

const sortOptions = [
  { id: "rating", label: "Top Rated" },
  { id: "price-low", label: "Price: Low to High" },
  { id: "price-high", label: "Price: High to Low" },
  { id: "time", label: "Fastest" },
]

export function FoodFilter({ onFilterChange }: FoodFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: null,
    spiceLevel: null,
    vegetarian: null,
    sortBy: "rating",
  })

  const handleCategoryChange = (categoryId: string) => {
    const newFilters = {
      ...filters,
      category: categoryId === "all" ? null : categoryId,
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleSpiceChange = (spiceId: string) => {
    const newFilters = {
      ...filters,
      spiceLevel: spiceId === "all" ? null : spiceId,
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleVegetarianChange = (isVeg: boolean | null) => {
    const newFilters = {
      ...filters,
      vegetarian: isVeg,
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleSortChange = (sortId: string) => {
    const newFilters = {
      ...filters,
      sortBy: sortId as FilterState["sortBy"],
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-black/50 backdrop-blur-md border border-cyan-500/20 rounded-xl p-6 space-y-6"
    >
      {/* Category Filter */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={
                filters.category === cat.id || (filters.category === null && cat.id === "all") ? "default" : "outline"
              }
              onClick={() => handleCategoryChange(cat.id)}
              className={`${
                filters.category === cat.id || (filters.category === null && cat.id === "all")
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-none"
                  : "border-cyan-500/30 hover:border-cyan-500/50"
              }`}
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Spice Level Filter */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Spice Level</h3>
        <div className="flex flex-wrap gap-2">
          {spiceLevels.map((spice) => (
            <Button
              key={spice.id}
              variant={
                filters.spiceLevel === spice.id || (filters.spiceLevel === null && spice.id === "all")
                  ? "default"
                  : "outline"
              }
              onClick={() => handleSpiceChange(spice.id)}
              className={`${
                filters.spiceLevel === spice.id || (filters.spiceLevel === null && spice.id === "all")
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-none"
                  : "border-cyan-500/30 hover:border-cyan-500/50"
              }`}
            >
              {spice.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Vegetarian Filter */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Diet</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filters.vegetarian === null ? "default" : "outline"}
            onClick={() => handleVegetarianChange(null)}
            className={`${
              filters.vegetarian === null
                ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-none"
                : "border-cyan-500/30 hover:border-cyan-500/50"
            }`}
          >
            All
          </Button>
          <Button
            variant={filters.vegetarian === true ? "default" : "outline"}
            onClick={() => handleVegetarianChange(true)}
            className={`${
              filters.vegetarian === true
                ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-none"
                : "border-cyan-500/30 hover:border-cyan-500/50"
            }`}
          >
            Vegetarian
          </Button>
          <Button
            variant={filters.vegetarian === false ? "default" : "outline"}
            onClick={() => handleVegetarianChange(false)}
            className={`${
              filters.vegetarian === false
                ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-none"
                : "border-cyan-500/30 hover:border-cyan-500/50"
            }`}
          >
            Non-Vegetarian
          </Button>
        </div>
      </div>

      {/* Sort Options */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Sort By</h3>
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((sort) => (
            <Button
              key={sort.id}
              variant={filters.sortBy === sort.id ? "default" : "outline"}
              onClick={() => handleSortChange(sort.id)}
              className={`${
                filters.sortBy === sort.id
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-none"
                  : "border-cyan-500/30 hover:border-cyan-500/50"
              }`}
            >
              {sort.label}
            </Button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
