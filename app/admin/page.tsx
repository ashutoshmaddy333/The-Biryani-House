"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, BarChart3, ShoppingBag, Calendar, UtensilsCrossed } from "lucide-react"
import { AdminStats } from "@/components/admin-stats"
import { AdminOrdersTable } from "@/components/admin-orders-table"
import { AdminReservations } from "@/components/admin-reservations"
import { AdminMenuManager } from "@/components/admin-menu-manager"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "reservations" | "menu">("overview")

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "reservations", label: "Reservations", icon: Calendar },
    { id: "menu", label: "Menu", icon: UtensilsCrossed },
  ]

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Link href="/" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 w-fit">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-400">Manage orders, reservations, and menu items</p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
                    : "border border-cyan-500/20 text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "overview" && (
            <div className="space-y-8">
              <AdminStats />
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Recent Orders</h2>
                <AdminOrdersTable />
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">All Orders</h2>
              <AdminOrdersTable />
            </div>
          )}

          {activeTab === "reservations" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Table Reservations</h2>
              <AdminReservations />
            </div>
          )}

          {activeTab === "menu" && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Menu Management</h2>
              <AdminMenuManager />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
