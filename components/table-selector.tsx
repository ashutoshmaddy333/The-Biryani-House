"use client"
import { motion } from "framer-motion"
import { Users } from "lucide-react"

interface Table {
  id: string
  number: number
  capacity: number
  isAvailable: boolean
  location: "window" | "corner" | "center"
}

interface TableSelectorProps {
  tables: Table[]
  selectedTable: string | null
  onSelectTable: (tableId: string) => void
  partySize: number
}

export function TableSelector({ tables, selectedTable, onSelectTable, partySize }: TableSelectorProps) {
  const availableTables = tables.filter((table) => table.capacity >= partySize && table.isAvailable)

  const locationLabels = {
    window: "Window Seat",
    corner: "Corner Table",
    center: "Center Table",
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Select Your Table</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {availableTables.map((table) => (
          <motion.button
            key={table.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectTable(table.id)}
            className={`p-4 rounded-lg border-2 transition-all duration-300 ${
              selectedTable === table.id
                ? "border-cyan-400 bg-cyan-500/20"
                : "border-cyan-500/30 bg-black/50 hover:border-cyan-500/50"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <span className="text-white font-semibold">Table {table.number}</span>
            </div>
            <div className="text-sm text-gray-400">
              <p>{table.capacity} seats</p>
              <p className="text-xs text-cyan-400">{locationLabels[table.location]}</p>
            </div>
          </motion.button>
        ))}
      </div>
      {availableTables.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p>No tables available for {partySize} people at this time</p>
        </div>
      )}
    </div>
  )
}
