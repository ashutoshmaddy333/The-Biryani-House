"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ShoppingCart, Clock, Users, Zap } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      icon: ShoppingCart,
      title: "Order Online",
      description: "Browse our menu and order for delivery",
      href: "/order",
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: Clock,
      title: "Track Order",
      description: "Check your order status in real-time",
      href: "/orders",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: Users,
      title: "Reserve Table",
      description: "Book a table for your special occasion",
      href: "/reserve",
      color: "from-orange-500 to-red-600",
    },
    {
      icon: Zap,
      title: "Special Offers",
      description: "Get exclusive deals and discounts",
      href: "/order",
      color: "from-green-500 to-emerald-600",
    },
  ]

  return (
    <section className="py-16 px-4 bg-black relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={action.href}>
                  <div className="group relative h-full p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-gradient-to-br from-black/40 to-black/20 backdrop-blur-sm hover:bg-gradient-to-br hover:from-black/60 hover:to-black/40 cursor-pointer">
                    {/* Background gradient */}
                    <div
                      className={`absolute inset-0 rounded-xl bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    ></div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${action.color} mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4">{action.description}</p>
                      <div className="flex items-center text-cyan-400 text-sm font-semibold group-hover:gap-2 transition-all">
                        Explore <span className="ml-1">→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
