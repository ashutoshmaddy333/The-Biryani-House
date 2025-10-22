"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { MenuHighlight } from "@/components/menu-highlight"

type MenuItem = {
  id: number
  name: string
  description: string
  price: string
  tags: string[]
}

type MenuCategory = {
  id: string
  name: string
  items: MenuItem[]
}

const menuData: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    items: [
      {
        id: 1,
        name: "Levitating Amuse-Bouche",
        description: "Spherified flavor bombs that float above your plate using magnetic levitation",
        price: "$18",
        tags: ["Signature", "Molecular"],
      },
      {
        id: 2,
        name: "Bioluminescent Oysters",
        description: "Fresh oysters with a naturally glowing phytoplankton mignonette",
        price: "$24",
        tags: ["Seafood", "Gluten-Free"],
      },
      {
        id: 3,
        name: "Nebula Tartare",
        description: "Hand-cut wagyu beef with cosmic spices and galaxy-inspired plating",
        price: "$22",
        tags: ["Raw", "Protein"],
      },
    ],
  },
  {
    id: "mains",
    name: "Main Courses",
    items: [
      {
        id: 4,
        name: "Quantum Salmon",
        description: "Precision-cooked salmon with state-changing textures and holographic garnish",
        price: "$42",
        tags: ["Seafood", "Signature"],
      },
      {
        id: 5,
        name: "Neo-Wagyu Experience",
        description: "Lab-cultivated A5 wagyu with edible circuitry and flavor-changing sauce",
        price: "$65",
        tags: ["Premium", "Interactive"],
      },
      {
        id: 6,
        name: "Vertical Garden",
        description: "Multi-level plant-based creation with ingredients grown in our vertical farm",
        price: "$38",
        tags: ["Vegan", "Sustainable"],
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        id: 7,
        name: "Antigravity Soufflé",
        description: "Deconstructed soufflé elements that reassemble in front of you",
        price: "$19",
        tags: ["Interactive", "Signature"],
      },
      {
        id: 8,
        name: "Cryogenic Fruit Mosaic",
        description: "Flash-frozen fruits with temperature-sensitive color-changing sauces",
        price: "$16",
        tags: ["Vegan", "Gluten-Free"],
      },
      {
        id: 9,
        name: "Memory Chocolate Sphere",
        description: "Chocolate sphere that melts to reveal a personalized dessert based on your preferences",
        price: "$24",
        tags: ["Interactive", "Contains Alcohol"],
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      {
        id: 10,
        name: "Aurora Borealis",
        description: "Color-shifting cocktail inspired by the northern lights with edible shimmer",
        price: "$16",
        tags: ["Alcoholic", "Signature"],
      },
      {
        id: 11,
        name: "Molecular Mocktail",
        description: "Non-alcoholic spherified drinks with flavor-changing pearls",
        price: "$14",
        tags: ["Non-Alcoholic", "Interactive"],
      },
      {
        id: 12,
        name: "Quantum Tea Service",
        description: "Temperature-sensitive teas that reveal different flavors as they cool",
        price: "$12",
        tags: ["Hot Beverage", "Caffeine-Free Option"],
      },
    ],
  },
]

export function Menu() {
  const [activeTab, setActiveTab] = useState("starters")
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-black to-gray-950 relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600/20 to-cyan-500/20"></div>
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
          >
            Our Menu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Explore our carefully crafted selection of futuristic culinary experiences
          </motion.p>
        </div>

        <MenuHighlight />

        <div className="mt-24">
          <Tabs defaultValue="starters" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-black/50 backdrop-blur-md border border-cyan-500/20 p-1">
                {menuData.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-purple-600/20 data-[state=active]:text-white"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <div ref={ref}>
              {menuData.map((category) => (
                <TabsContent key={category.id} value={category.id}>
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView && activeTab === category.id ? "visible" : "hidden"}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    {category.items.map((item) => (
                      <motion.div
                        key={item.id}
                        variants={itemVariants}
                        className="border border-cyan-500/20 rounded-lg p-6 bg-black/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                          <span className="text-cyan-400 font-bold">{item.price}</span>
                        </div>
                        <p className="text-gray-400 mb-4">{item.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="border-purple-500/50 text-purple-400 text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
