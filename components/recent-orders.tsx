"use client"

import { motion } from "framer-motion"
import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function RecentOrders() {
  // Mock recent orders - in production, this would come from user data
  const recentOrders = [
    {
      id: "ORD-001",
      items: "Hyderabadi Biryani x2, Hakka Noodles x1",
      total: 780,
      status: "Delivered",
      date: "Today, 2:30 PM",
      statusColor: "text-green-400",
    },
    {
      id: "ORD-002",
      items: "Chicken Manchurian x1, Fried Rice x1",
      total: 400,
      status: "In Transit",
      date: "Yesterday, 7:15 PM",
      statusColor: "text-blue-400",
    },
    {
      id: "ORD-003",
      items: "Vegetable Biryani x1, Samosa x2",
      total: 380,
      status: "Delivered",
      date: "2 days ago",
      statusColor: "text-green-400",
    },
  ]

  return (
    <section className="py-20 px-4 bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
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
            Your Recent Orders
          </h2>
          <p className="text-gray-400 text-lg">Track and reorder your favorite meals</p>
        </motion.div>

        {/* Orders List */}
        <div className="space-y-4 mb-8">
          {recentOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-gradient-to-r from-black/40 to-black/20 backdrop-blur-sm hover:bg-gradient-to-r hover:from-black/60 hover:to-black/40"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Order Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white">{order.id}</h3>
                    <span className={`text-sm font-semibold ${order.statusColor}`}>{order.status}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{order.items}</p>
                  <div className="flex items-center gap-4 text-gray-500 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {order.date}
                    </div>
                  </div>
                </div>

                {/* Price and Action */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-gray-400 text-sm">Total</p>
                    <p className="text-2xl font-bold text-cyan-400">₹{order.total}</p>
                  </div>
                  <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90">
                    Reorder
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Orders Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link href="/orders">
            <Button
              variant="outline"
              className="border-cyan-500 text-cyan-400 hover:bg-cyan-950/30 transition-colors px-8 py-6 text-lg bg-transparent"
            >
              View All Orders
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
