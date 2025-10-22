"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const chefs = [
  {
    id: 1,
    name: "Chef Rajesh Kumar",
    title: "Executive Chef - Biryani Specialist",
    image: "/images/chef-cutting.jpeg",
    specialties: ["Hyderabadi Biryani", "Lucknowi Biryani", "Traditional Spices"],
    bio: "With over 20 years of experience in authentic Indian cuisine, Chef Rajesh brings traditional Biryani recipes from Hyderabad and Lucknow. His passion for preserving authentic flavors while adding modern presentation defines The Biryani House's culinary direction.",
  },
  {
    id: 2,
    name: "Chef Mei Wong",
    title: "Head Chef - Chinese Cuisine",
    image: "/images/chef-flames.jpeg",
    specialties: ["Sichuan Cuisine", "Wok Techniques", "Asian Fusion"],
    bio: "Chef Mei is renowned for her authentic Chinese cooking techniques and dramatic wok presentations. After training in Beijing and Shanghai, she developed a signature style that combines precise technique with traditional flavors and modern plating.",
  },
  {
    id: 3,
    name: "Chef Priya Sharma",
    title: "Pastry Chef",
    image: "/images/chef-pizza.jpeg",
    specialties: ["Indian Desserts", "Fusion Sweets", "Artisanal Breads"],
    bio: "Chef Priya transforms traditional Indian desserts into contemporary creations. Her background in both traditional Indian sweets and modern pastry allows her to create desserts that honor tradition while delivering extraordinary flavors.",
  },
]

export function Chefs() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="chefs" className="py-24 bg-gradient-to-b from-black to-gray-950 relative">
      {/* Decorative elements */}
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
            Meet Our Chefs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            The culinary visionaries behind The Biryani House's authentic dining experience
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {chefs.map((chef) => (
            <motion.div key={chef.id} variants={itemVariants}>
              <Card className="bg-black/50 backdrop-blur-md border border-cyan-500/20 overflow-hidden h-full">
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={chef.image || "/placeholder.svg"}
                    alt={chef.name}
                    fill
                    className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{chef.name}</h3>
                    <p className="text-cyan-400 font-medium">{chef.title}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {chef.specialties.map((specialty, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="border-purple-500/50 text-purple-400 bg-purple-950/20"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-gray-300">{chef.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
