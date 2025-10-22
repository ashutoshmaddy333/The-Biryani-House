"use client"

import { motion } from "framer-motion"
import { MapPin, User } from "lucide-react"

interface DeliveryMapProps {
  deliveryPersonName: string
  deliveryPersonPhone: string
  estimatedTime: string
  currentLocation: string
}

export function DeliveryMap({
  deliveryPersonName,
  deliveryPersonPhone,
  estimatedTime,
  currentLocation,
}: DeliveryMapProps) {
  return (
    <div className="w-full rounded-xl border border-cyan-500/20 overflow-hidden bg-black/40 backdrop-blur-sm">
      {/* Map placeholder with animated delivery person */}
      <div className="relative w-full h-64 bg-gradient-to-br from-cyan-950/30 to-purple-950/30 flex items-center justify-center overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(0deg, transparent 24%, rgba(0, 255, 255, 0.05) 25%, rgba(0, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, 0.05) 75%, rgba(0, 255, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, 0.05) 25%, rgba(0, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, 0.05) 75%, rgba(0, 255, 255, 0.05) 76%, transparent 77%, transparent)",
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        {/* Delivery person marker */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="relative z-10"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/50">
            <User className="w-6 h-6 text-white" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            className="absolute inset-0 rounded-full border-2 border-cyan-500/50"
          />
        </motion.div>

        {/* Destination marker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-8 right-8"
        >
          <MapPin className="w-8 h-8 text-red-500 drop-shadow-lg" />
        </motion.div>
      </div>

      {/* Delivery Info */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">Delivery Partner</p>
            <p className="text-white font-semibold">{deliveryPersonName}</p>
          </div>
          <a
            href={`tel:${deliveryPersonPhone}`}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Call
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm mb-1">Estimated Time</p>
            <p className="text-cyan-400 font-semibold">{estimatedTime}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-1">Current Location</p>
            <p className="text-cyan-400 font-semibold text-sm">{currentLocation}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
