"use client"

import { motion } from "framer-motion"
import { TrendingUp, ShoppingBag, Users, Clock } from "lucide-react"

export function AdminStats() {
  const stats = [
    {
      label: "Total Orders",
      value: "1,234",
      change: "+12%",
      icon: ShoppingBag,
      color: "from-cyan-500 to-blue-600",
    },
    {
      label: "Revenue Today",
      value: "₹45,320",
      change: "+8%",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600",
    },
    {
      label: "Active Users",
      value: "892",
      change: "+5%",
      icon: Users,
      color: "from-purple-500 to-pink-600",
    },
    {
      label: "Avg Delivery Time",
      value: "28 mins",
      change: "-2%",
      icon: Clock,
      color: "from-orange-500 to-red-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-xl border border-cyan-500/20 bg-gradient-to-br from-black/40 to-black/20 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
