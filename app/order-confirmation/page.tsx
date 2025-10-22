"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Clock, MapPin, Phone } from "lucide-react"
import Link from "next/link"

export default function OrderConfirmationPage() {
  const [orderId] = useState(() => `ORD-${Date.now()}`)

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
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl mx-auto text-center space-y-8"
          >
            {/* Success Icon */}
            <motion.div variants={itemVariants} className="flex justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
              >
                <CheckCircle className="w-24 h-24 text-green-400" />
              </motion.div>
            </motion.div>

            {/* Title */}
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Order Confirmed!
              </h1>
              <p className="text-xl text-gray-300">Thank you for your order</p>
            </motion.div>

            {/* Order ID */}
            <motion.div variants={itemVariants} className="bg-black/50 border border-cyan-500/20 rounded-xl p-6">
              <p className="text-gray-400 mb-2">Order ID</p>
              <p className="text-2xl font-bold text-cyan-400">{orderId}</p>
            </motion.div>

            {/* Order Details */}
            <motion.div
              variants={itemVariants}
              className="bg-black/50 border border-cyan-500/20 rounded-xl p-6 space-y-4 text-left"
            >
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Estimated Delivery</p>
                  <p className="text-white font-semibold">30-45 minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Delivery Address</p>
                  <p className="text-white font-semibold">Your registered address</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Contact</p>
                  <p className="text-white font-semibold">We'll call you soon</p>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/order-tracking" className="flex-1">
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold">
                  Track Order
                </Button>
              </Link>
              <Link href="/order" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-cyan-500/30 hover:border-cyan-500/50 text-white py-6 text-lg font-semibold bg-transparent"
                >
                  Order More
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
