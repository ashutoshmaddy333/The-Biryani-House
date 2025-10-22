"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OrderTimeline } from "@/components/order-timeline"
import { DeliveryMap } from "@/components/delivery-map"

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>("ORD-001")

  // Mock orders data
  const orders = [
    {
      id: "ORD-001",
      date: "Today, 2:30 PM",
      status: "delivered" as const,
      items: [
        { name: "Hyderabadi Biryani", quantity: 2, price: 320 },
        { name: "Hakka Noodles", quantity: 1, price: 180 },
      ],
      subtotal: 820,
      tax: 147,
      delivery: 50,
      total: 1017,
      deliveryAddress: "123 Main Street, Apt 4B, New York, NY 10001",
      deliveryPerson: "Raj Kumar",
      deliveryPhone: "+1-555-0123",
      estimatedTime: "Delivered",
      currentLocation: "Your Location",
    },
    {
      id: "ORD-002",
      date: "Yesterday, 7:15 PM",
      status: "out_for_delivery" as const,
      items: [
        { name: "Chicken Manchurian", quantity: 1, price: 240 },
        { name: "Fried Rice", quantity: 1, price: 160 },
      ],
      subtotal: 400,
      tax: 72,
      delivery: 50,
      total: 522,
      deliveryAddress: "456 Oak Avenue, Suite 200, New York, NY 10002",
      deliveryPerson: "Priya Singh",
      deliveryPhone: "+1-555-0124",
      estimatedTime: "15 mins",
      currentLocation: "2 km away",
    },
    {
      id: "ORD-003",
      date: "2 days ago",
      status: "delivered" as const,
      items: [
        { name: "Vegetable Biryani", quantity: 1, price: 220 },
        { name: "Samosa (4 pcs)", quantity: 2, price: 80 },
      ],
      subtotal: 380,
      tax: 68,
      delivery: 50,
      total: 498,
      deliveryAddress: "789 Pine Road, Floor 5, New York, NY 10003",
      deliveryPerson: "Amit Patel",
      deliveryPhone: "+1-555-0125",
      estimatedTime: "Delivered",
      currentLocation: "Your Location",
    },
  ]

  const currentOrder = orders.find((o) => o.id === selectedOrder)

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
            Your Orders
          </h1>
          <p className="text-gray-400">Track and manage all your orders</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Orders List */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <div className="space-y-3">
              {orders.map((order) => (
                <motion.button
                  key={order.id}
                  onClick={() => setSelectedOrder(order.id)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full p-4 rounded-xl border transition-all duration-300 text-left ${
                    selectedOrder === order.id
                      ? "border-cyan-500 bg-gradient-to-r from-cyan-500/20 to-purple-600/20"
                      : "border-cyan-500/20 bg-black/40 hover:border-cyan-500/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-white">{order.id}</p>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        order.status === "delivered" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {order.status === "delivered" ? "Delivered" : "In Transit"}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{order.date}</p>
                  <p className="text-cyan-400 font-semibold">₹{order.total}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Order Details */}
          {currentOrder && (
            <motion.div
              key={currentOrder.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Order Timeline */}
              <div className="p-6 rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-6">Order Status</h3>
                <OrderTimeline status={currentOrder.status} />
              </div>

              {/* Delivery Map */}
              {currentOrder.status !== "delivered" && (
                <DeliveryMap
                  deliveryPersonName={currentOrder.deliveryPerson}
                  deliveryPersonPhone={currentOrder.deliveryPhone}
                  estimatedTime={currentOrder.estimatedTime}
                  currentLocation={currentOrder.currentLocation}
                />
              )}

              {/* Order Items */}
              <div className="p-6 rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-4">Order Items</h3>
                <div className="space-y-3">
                  {currentOrder.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between pb-3 border-b border-gray-700 last:border-0"
                    >
                      <div>
                        <p className="text-white font-semibold">{item.name}</p>
                        <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-cyan-400 font-semibold">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="p-6 rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{currentOrder.subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-400">
                    <span>Tax</span>
                    <span>₹{currentOrder.tax}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-400">
                    <span>Delivery</span>
                    <span>₹{currentOrder.delivery}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-700">
                    <span className="font-semibold text-white">Total</span>
                    <span className="text-2xl font-bold text-cyan-400">₹{currentOrder.total}</span>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="p-6 rounded-xl border border-cyan-500/20 bg-black/40 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-4">Delivery Address</h3>
                <p className="text-gray-300">{currentOrder.deliveryAddress}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90">
                  <Download className="w-4 h-4 mr-2" />
                  Download Invoice
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-cyan-500 text-cyan-400 hover:bg-cyan-950/30 bg-transparent"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Order
                </Button>
              </div>

              {/* Reorder Button */}
              <Link href="/order">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-none hover:opacity-90 py-6 text-lg">
                  Reorder Same Items
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
