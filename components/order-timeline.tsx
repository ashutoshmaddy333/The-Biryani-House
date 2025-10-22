"use client"

import { motion } from "framer-motion"
import { Check, Clock, Truck, MapPin } from "lucide-react"

interface OrderTimelineProps {
  status: "confirmed" | "preparing" | "ready" | "out_for_delivery" | "delivered"
}

export function OrderTimeline({ status }: OrderTimelineProps) {
  const steps = [
    { id: "confirmed", label: "Order Confirmed", icon: Check },
    { id: "preparing", label: "Preparing", icon: Clock },
    { id: "ready", label: "Ready for Pickup", icon: Check },
    { id: "out_for_delivery", label: "Out for Delivery", icon: Truck },
    { id: "delivered", label: "Delivered", icon: MapPin },
  ]

  const statusIndex = steps.findIndex((step) => step.id === status)

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isCompleted = index <= statusIndex
          const isCurrent = index === statusIndex

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center flex-1"
            >
              {/* Icon Circle */}
              <motion.div
                animate={isCurrent ? { scale: 1.2 } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                  isCompleted ? "bg-gradient-to-r from-cyan-500 to-purple-600" : "bg-gray-700 border-2 border-gray-600"
                }`}
              >
                <Icon className={`w-6 h-6 ${isCompleted ? "text-white" : "text-gray-400"}`} />
              </motion.div>

              {/* Label */}
              <p
                className={`text-xs md:text-sm font-semibold text-center transition-colors duration-300 ${
                  isCompleted ? "text-cyan-400" : "text-gray-500"
                }`}
              >
                {step.label}
              </p>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isCompleted ? 1 : 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  className="absolute top-6 left-1/2 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-600 origin-left"
                  style={{ width: "calc(100% - 24px)" }}
                />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
