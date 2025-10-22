"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Eye, CheckCircle, Clock, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Order {
  id: string
  customer: string
  items: number
  total: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "out_for_delivery" | "delivered"
  time: string
  phone: string
}

export function AdminOrdersTable() {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)

  const orders: Order[] = [
    {
      id: "ORD-001",
      customer: "John Doe",
      items: 3,
      total: 1017,
      status: "delivered",
      time: "2:30 PM",
      phone: "+1-555-0123",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      items: 2,
      total: 522,
      status: "out_for_delivery",
      time: "7:15 PM",
      phone: "+1-555-0124",
    },
    {
      id: "ORD-003",
      customer: "Mike Johnson",
      items: 4,
      total: 1245,
      status: "preparing",
      time: "8:45 PM",
      phone: "+1-555-0125",
    },
    {
      id: "ORD-004",
      customer: "Sarah Williams",
      items: 2,
      total: 680,
      status: "confirmed",
      time: "9:10 PM",
      phone: "+1-555-0126",
    },
    {
      id: "ORD-005",
      customer: "Robert Brown",
      items: 5,
      total: 1890,
      status: "pending",
      time: "9:25 PM",
      phone: "+1-555-0127",
    },
  ]

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400"
      case "confirmed":
        return "bg-blue-500/20 text-blue-400"
      case "preparing":
        return "bg-purple-500/20 text-purple-400"
      case "ready":
        return "bg-cyan-500/20 text-cyan-400"
      case "out_for_delivery":
        return "bg-orange-500/20 text-orange-400"
      case "delivered":
        return "bg-green-500/20 text-green-400"
    }
  }

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />
      case "preparing":
        return <Clock className="w-4 h-4" />
      case "ready":
        return <CheckCircle className="w-4 h-4" />
      case "out_for_delivery":
        return <Truck className="w-4 h-4" />
      case "delivered":
        return <CheckCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-cyan-500/20 bg-black/60">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Order ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Customer</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Items</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Total</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Time</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors duration-200"
              >
                <td className="px-6 py-4 text-sm font-semibold text-cyan-400">{order.id}</td>
                <td className="px-6 py-4 text-sm text-white">{order.customer}</td>
                <td className="px-6 py-4 text-sm text-gray-300">{order.items} items</td>
                <td className="px-6 py-4 text-sm font-semibold text-white">₹{order.total}</td>
                <td className="px-6 py-4">
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}
                  >
                    {getStatusIcon(order.status)}
                    {order.status.replace(/_/g, " ").charAt(0).toUpperCase() + order.status.replace(/_/g, " ").slice(1)}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-400">{order.time}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="hover:bg-cyan-500/20 text-cyan-400"
                      onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90"
                    >
                      Update
                    </Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
