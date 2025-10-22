"use client"
import { motion } from "framer-motion"
import { Clock } from "lucide-react"

interface TimeSlot {
  time: string
  available: number
}

interface TimeSlotPickerProps {
  selectedTime: string | null
  onSelectTime: (time: string) => void
}

const timeSlots: TimeSlot[] = [
  { time: "11:00 AM", available: 5 },
  { time: "11:30 AM", available: 3 },
  { time: "12:00 PM", available: 2 },
  { time: "12:30 PM", available: 0 },
  { time: "01:00 PM", available: 4 },
  { time: "01:30 PM", available: 6 },
  { time: "02:00 PM", available: 5 },
  { time: "06:00 PM", available: 3 },
  { time: "06:30 PM", available: 1 },
  { time: "07:00 PM", available: 4 },
  { time: "07:30 PM", available: 2 },
  { time: "08:00 PM", available: 5 },
]

export function TimeSlotPicker({ selectedTime, onSelectTime }: TimeSlotPickerProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <Clock className="w-5 h-5 text-cyan-400" />
        Select Time
      </h3>
      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
        {timeSlots.map((slot) => (
          <motion.button
            key={slot.time}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => slot.available > 0 && onSelectTime(slot.time)}
            disabled={slot.available === 0}
            className={`p-3 rounded-lg border-2 transition-all duration-300 ${
              selectedTime === slot.time
                ? "border-cyan-400 bg-cyan-500/20"
                : slot.available === 0
                  ? "border-red-500/30 bg-red-500/10 opacity-50 cursor-not-allowed"
                  : "border-cyan-500/30 bg-black/50 hover:border-cyan-500/50"
            }`}
          >
            <div className="text-sm font-semibold text-white">{slot.time}</div>
            <div className={`text-xs mt-1 ${slot.available === 0 ? "text-red-400" : "text-cyan-400"}`}>
              {slot.available === 0 ? "Full" : `${slot.available} slots`}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
