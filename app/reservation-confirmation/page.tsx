"use client"

import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Calendar, Clock, Users, MapPin, Phone } from "lucide-react"
import Link from "next/link"

export default function ReservationConfirmationPage() {
  const searchParams = useSearchParams()
  const reservationId = searchParams.get("id") || `RES-${Date.now()}`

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
            className="max-w-2xl mx-auto space-y-8"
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
            <motion.div variants={itemVariants} className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Reservation Confirmed!
              </h1>
              <p className="text-xl text-gray-300">Your table is reserved at The Biryani House & Chinese</p>
            </motion.div>

            {/* Reservation ID */}
            <motion.div
              variants={itemVariants}
              className="bg-black/50 border border-cyan-500/20 rounded-xl p-6 text-center"
            >
              <p className="text-gray-400 mb-2">Reservation ID</p>
              <p className="text-2xl font-bold text-cyan-400 font-mono">{reservationId}</p>
            </motion.div>

            {/* Reservation Details */}
            <motion.div
              variants={itemVariants}
              className="bg-black/50 border border-cyan-500/20 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-start gap-4">
                <Calendar className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Date</p>
                  <p className="text-white font-semibold">Tomorrow, 7:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Time</p>
                  <p className="text-white font-semibold">7:00 PM - 9:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Party Size</p>
                  <p className="text-white font-semibold">4 People</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Table</p>
                  <p className="text-white font-semibold">Table 4 - Center Location</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">Contact</p>
                  <p className="text-white font-semibold">We'll call you 30 minutes before</p>
                </div>
              </div>
            </motion.div>

            {/* Important Notes */}
            <motion.div
              variants={itemVariants}
              className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-6 space-y-3"
            >
              <p className="font-semibold text-white">Important Information:</p>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>✓ Please arrive 10 minutes early for your reservation</li>
                <li>✓ A confirmation email has been sent to your registered email address</li>
                <li>✓ You can cancel up to 2 hours before your reservation time</li>
                <li>✓ Maximum dining time is 2 hours during peak hours</li>
                <li>✓ We offer complimentary welcome drinks for reservations</li>
              </ul>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/order" className="flex-1">
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold">
                  Pre-Order Food
                </Button>
              </Link>
              <Link href="/" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-cyan-500/30 hover:border-cyan-500/50 text-white py-6 text-lg font-semibold bg-transparent"
                >
                  Back to Home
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
