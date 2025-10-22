"use client"

import { motion } from "framer-motion"
import { Calendar, Users, Phone, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Reservation {
  id: string
  customer: string
  date: string
  time: string
  guests: number
  phone: string
  status: "pending" | "confirmed" | "completed"
}

export function AdminReservations() {
  const reservations: Reservation[] = [
    {
      id: "RES-001",
      customer: "Alice Cooper",
      date: "Dec 25, 2024",
      time: "7:00 PM",
      guests: 4,
      phone: "+1-555-0128",
      status: "confirmed",
    },
    {
      id: "RES-002",
      customer: "Bob Wilson",
      date: "Dec 26, 2024",
      time: "8:30 PM",
      guests: 6,
      phone: "+1-555-0129",
      status: "pending",
    },
    {
      id: "RES-003",
      customer: "Carol Davis",
      date: "Dec 27, 2024",
      time: "6:00 PM",
      guests: 2,
      phone: "+1-555-0130",
      status: "confirmed",
    },
  ]

  return (
    <div className="rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm p-6">
      <h3 className="text-xl font-bold text-white mb-6">Upcoming Reservations</h3>

      <div className="space-y-4">
        {reservations.map((reservation, index) => (
          <motion.div
            key={reservation.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-black/40"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-semibold text-white">{reservation.customer}</p>
                <p className="text-sm text-gray-400">{reservation.id}</p>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                  reservation.status === "confirmed"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-yellow-500/20 text-yellow-400"
                }`}
              >
                {reservation.status === "confirmed" ? (
                  <CheckCircle className="w-3 h-3" />
                ) : (
                  <Clock className="w-3 h-3" />
                )}
                {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <Calendar className="w-4 h-4 text-cyan-400" />
                {reservation.date}
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-4 h-4 text-cyan-400" />
                {reservation.time}
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Users className="w-4 h-4 text-cyan-400" />
                {reservation.guests} guests
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4 text-cyan-400" />
                {reservation.phone}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90"
              >
                Confirm
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-cyan-500 text-cyan-400 hover:bg-cyan-950/30 bg-transparent"
              >
                Reschedule
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
