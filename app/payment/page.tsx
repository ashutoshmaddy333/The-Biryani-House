"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PaymentForm } from "@/components/payment-form"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ArrowLeft, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const amount = Number.parseFloat(searchParams.get("amount") || "0") || 500
  const orderId = searchParams.get("orderId") || "ORD-" + Date.now()

  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handlePaymentSuccess = () => {
    setPaymentStatus("success")
    setTimeout(() => {
      router.push(`/order-confirmation?orderId=${orderId}`)
    }, 2000)
  }

  const handlePaymentError = (error: string) => {
    setPaymentStatus("error")
    setErrorMessage(error)
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <Link
              href="/checkout"
              className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Checkout
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Secure Payment
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="bg-black/50 border-cyan-500/20 p-8">
                {paymentStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      className="flex justify-center"
                    >
                      <CheckCircle className="w-16 h-16 text-green-400" />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-white">Payment Successful!</h2>
                    <p className="text-gray-300">Redirecting to order confirmation...</p>
                  </motion.div>
                ) : paymentStatus === "error" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-red-400">Payment Failed</p>
                        <p className="text-red-300 text-sm mt-1">{errorMessage}</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => setPaymentStatus("idle")}
                      className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold"
                    >
                      Try Again
                    </Button>
                  </motion.div>
                ) : (
                  <PaymentForm
                    amount={amount}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                    isProcessing={paymentStatus === "processing"}
                  />
                )}
              </Card>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <Card className="bg-black/50 border-cyan-500/20 p-6 sticky top-24 space-y-6">
                <h2 className="text-xl font-bold text-white">Order Summary</h2>

                <div className="space-y-3 border-b border-cyan-500/20 pb-4">
                  <div className="flex justify-between text-gray-400">
                    <span>Order ID:</span>
                    <span className="text-white font-mono text-sm">{orderId}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal:</span>
                    <span className="text-white">₹{(amount * 0.85).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Delivery:</span>
                    <span className="text-white">₹50</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Tax:</span>
                    <span className="text-white">₹{(amount * 0.1).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-white font-bold text-lg">
                  <span>Total Amount:</span>
                  <span className="text-cyan-400">₹{amount.toFixed(2)}</span>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 space-y-2 text-sm text-gray-300">
                  <p className="font-semibold text-white">Payment Methods Accepted:</p>
                  <ul className="space-y-1">
                    <li>✓ Credit/Debit Cards (Visa, Mastercard)</li>
                    <li>✓ UPI</li>
                    <li>✓ Digital Wallets</li>
                  </ul>
                </div>

                <div className="bg-black/50 border border-cyan-500/20 rounded-lg p-4 text-xs text-gray-400">
                  <p className="font-semibold text-white mb-2">Security Features:</p>
                  <ul className="space-y-1">
                    <li>✓ SSL Encrypted</li>
                    <li>✓ PCI DSS Compliant</li>
                    <li>✓ 3D Secure</li>
                  </ul>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
