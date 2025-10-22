"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/20 to-purple-600/20"></div>
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-xl blur-sm"></div>
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="/images/chef-preparing.jpeg"
                alt="Chef preparing gourmet appetizers"
                width={800}
                height={600}
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Our Story
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-600"></div>
            </motion.div>

            <motion.p variants={itemVariants} className="text-gray-300 text-lg">
              Founded in 2024, The Biryani House represents the perfect blend of authentic Indian and Chinese cuisine
              with modern culinary innovation. Our team of experienced chefs brings traditional recipes and contemporary
              techniques together.
            </motion.p>

            <motion.p variants={itemVariants} className="text-gray-300 text-lg">
              We combine time-honored cooking traditions with modern presentation to create dishes that honor our
              heritage while embracing the future. Each plate tells a story of our culinary journey across India and
              China.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mt-8">
              <div className="border border-cyan-500/30 rounded-lg p-4 bg-black/50 backdrop-blur-sm">
                <h3 className="text-cyan-400 text-xl font-semibold mb-2">Authenticity</h3>
                <p className="text-gray-400">Traditional recipes passed down through generations</p>
              </div>
              <div className="border border-purple-600/30 rounded-lg p-4 bg-black/50 backdrop-blur-sm">
                <h3 className="text-purple-400 text-xl font-semibold mb-2">Quality</h3>
                <p className="text-gray-400">Premium ingredients sourced from trusted suppliers</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
