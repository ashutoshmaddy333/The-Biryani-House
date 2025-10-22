"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export function CategoryShowcase() {
  const categories = [
    {
      name: "Biryani",
      description: "Fragrant rice dishes with aromatic spices",
      color: "from-orange-500 to-red-600",
      icon: "🍚",
    },
    {
      name: "Chinese",
      description: "Stir-fried noodles and rice specialties",
      color: "from-red-500 to-pink-600",
      icon: "🥢",
    },
    {
      name: "Appetizers",
      description: "Crispy starters and snacks",
      color: "from-yellow-500 to-orange-600",
      icon: "🥟",
    },
    {
      name: "Desserts",
      description: "Sweet treats and traditional sweets",
      color: "from-pink-500 to-purple-600",
      icon: "🍰",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black via-black/95 to-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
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
            Explore Categories
          </h2>
          <p className="text-gray-400 text-lg">Choose from our diverse menu categories</p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/order?category=${category.name.toLowerCase()}`}>
                <div
                  className={`group relative h-48 rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-gradient-to-br ${category.color} p-6 flex flex-col justify-between cursor-pointer`}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="text-5xl mb-4">{category.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                    <p className="text-gray-200 text-sm">{category.description}</p>
                  </div>

                  {/* Hover indicator */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="relative z-10 text-white font-semibold flex items-center gap-2"
                  >
                    Explore <span>→</span>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
