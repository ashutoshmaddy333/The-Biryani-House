"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TableSelector } from "@/components/table-selector"
import { TimeSlotPicker } from "@/components/time-slot-picker"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Calendar, Users, MessageSquare, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"

interface Table {
  id: string
  number: number
  capacity: number
  isAvailable: boolean
  location: "window" | "corner" | "center"
}

const availableTables: Table[] = [
  { id: "t1", number: 1, capacity: 2, isAvailable: true, location: "window" },
  { id: "t2", number: 2, capacity: 2, isAvailable: true, location: "window" },
  { id: "t3", number: 3, capacity: 4, isAvailable: true, location: "corner" },
  { id: "t4", number: 4, capacity: 4, isAvailable: true, location: "center" },
  { id: "t5", number: 5, capacity: 6, isAvailable: true, location: "center" },
  { id: "t6", number: 6, capacity: 6, isAvailable: false, location: "window" },
  { id: "t7", number: 7, capacity: 8, isAvailable: true, location: "corner" },
  { id: "t8", number: 8, capacity: 8, isAvailable: true, location: "center" },
]

export default function ReservePage() {
  const router = useRouter()
  const [reservationData, setReservationData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: format(new Date(), "yyyy-MM-dd"),
    partySize: "2",
    specialRequests: "",
  })

  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [reservationId, setReservationId] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setReservationData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!reservationData.fullName || !reservationData.email || !reservationData.phone) {
      alert("Please fill in all required fields")
      return
    }

    if (!selectedTable || !selectedTime) {
      alert("Please select a table and time")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const newReservationId = `RES-${Date.now()}`
      setReservationId(newReservationId)
      setShowSuccess(true)

      setTimeout(() => {
        router.push(`/reservation-confirmation?id=${newReservationId}`)
      }, 2000)
    } catch (error) {
      alert("Failed to create reservation. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center space-y-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
              >
                <CheckCircle className="w-24 h-24 text-green-400 mx-auto" />
              </motion.div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Reservation Confirmed!
              </h1>
              <p className="text-xl text-gray-300">Redirecting to confirmation page...</p>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Reserve Your Table
            </h1>
            <p className="text-xl text-gray-300">Experience fine dining at The Biryani House & Chinese</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Reservation Form */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <Card className="bg-black/50 border-cyan-500/20 p-8 space-y-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">Your Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-white">
                          Full Name *
                        </Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          value={reservationData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-white">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={reservationData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="phone" className="text-white">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={reservationData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone number"
                          className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Reservation Details */}
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">Reservation Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date" className="text-white flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-cyan-400" />
                          Reservation Date *
                        </Label>
                        <Input
                          id="date"
                          name="date"
                          type="date"
                          value={reservationData.date}
                          onChange={handleInputChange}
                          className="bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="partySize" className="text-white flex items-center gap-2">
                          <Users className="w-4 h-4 text-cyan-400" />
                          Party Size *
                        </Label>
                        <select
                          id="partySize"
                          name="partySize"
                          value={reservationData.partySize}
                          onChange={(e) => setReservationData((prev) => ({ ...prev, partySize: e.target.value }))}
                          className="w-full bg-black/50 border border-cyan-500/30 focus:border-cyan-500 transition-colors text-white rounded-md px-3 py-2"
                        >
                          <option value="1">1 Person</option>
                          <option value="2">2 People</option>
                          <option value="3">3 People</option>
                          <option value="4">4 People</option>
                          <option value="5">5 People</option>
                          <option value="6">6 People</option>
                          <option value="7">7 People</option>
                          <option value="8">8+ People</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div className="bg-black/50 border border-cyan-500/20 rounded-lg p-6">
                    <TimeSlotPicker selectedTime={selectedTime} onSelectTime={setSelectedTime} />
                  </div>

                  {/* Table Selection */}
                  <div className="bg-black/50 border border-cyan-500/20 rounded-lg p-6">
                    <TableSelector
                      tables={availableTables}
                      selectedTable={selectedTable}
                      onSelectTable={setSelectedTable}
                      partySize={Number.parseInt(reservationData.partySize)}
                    />
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-2">
                    <Label htmlFor="specialRequests" className="text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-cyan-400" />
                      Special Requests
                    </Label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={reservationData.specialRequests}
                      onChange={handleInputChange}
                      placeholder="Any special requests or dietary requirements?"
                      rows={4}
                      className="w-full bg-black/50 border border-cyan-500/30 focus:border-cyan-500 transition-colors text-white rounded-md px-3 py-2 placeholder:text-gray-500"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold"
                  >
                    {isSubmitting ? "Confirming Reservation..." : "Confirm Reservation"}
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Reservation Summary */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <Card className="bg-black/50 border-cyan-500/20 p-6 sticky top-24 space-y-6">
                <h2 className="text-xl font-bold text-white">Reservation Summary</h2>

                <div className="space-y-4 border-b border-cyan-500/20 pb-4">
                  <div>
                    <p className="text-gray-400 text-sm">Name</p>
                    <p className="text-white font-semibold">{reservationData.fullName || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Date</p>
                    <p className="text-white font-semibold">{format(new Date(reservationData.date), "PPP")}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Time</p>
                    <p className="text-white font-semibold">{selectedTime || "Not selected"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Party Size</p>
                    <p className="text-white font-semibold">{reservationData.partySize} People</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Table</p>
                    <p className="text-white font-semibold">
                      {selectedTable
                        ? `Table ${availableTables.find((t) => t.id === selectedTable)?.number}`
                        : "Not selected"}
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 space-y-2 text-sm text-gray-300">
                  <p className="font-semibold text-white">Important Information:</p>
                  <ul className="space-y-1">
                    <li>✓ Please arrive 10 minutes early</li>
                    <li>✓ Confirmation will be sent to your email</li>
                    <li>✓ Cancellation up to 2 hours before</li>
                    <li>✓ Maximum 2-hour dining time</li>
                  </ul>
                </div>

                <Link href="/order" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-cyan-500/30 hover:border-cyan-500/50 text-white bg-transparent"
                  >
                    Continue to Order
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
