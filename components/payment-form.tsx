"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { Lock, AlertCircle } from "lucide-react"

interface PaymentFormProps {
  amount: number
  onSuccess: () => void
  onError: (error: string) => void
  isProcessing: boolean
}

export function PaymentForm({ amount, onSuccess, onError, isProcessing }: PaymentFormProps) {
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isValidating, setIsValidating] = useState(false)

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\s/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim()
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "")
    if (value.length <= 16) {
      setCardData((prev) => ({
        ...prev,
        cardNumber: formatCardNumber(value),
      }))
      setErrors((prev) => ({ ...prev, cardNumber: "" }))
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = formatExpiryDate(e.target.value)
    if (value.length <= 5) {
      setCardData((prev) => ({
        ...prev,
        expiryDate: value,
      }))
      setErrors((prev) => ({ ...prev, expiryDate: "" }))
    }
  }

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 3) {
      setCardData((prev) => ({
        ...prev,
        cvv: value,
      }))
      setErrors((prev) => ({ ...prev, cvv: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!cardData.cardNumber || cardData.cardNumber.replace(/\s/g, "").length !== 16) {
      newErrors.cardNumber = "Please enter a valid 16-digit card number"
    }

    if (!cardData.cardName.trim()) {
      newErrors.cardName = "Please enter the cardholder name"
    }

    if (!cardData.expiryDate || cardData.expiryDate.length !== 5) {
      newErrors.expiryDate = "Please enter a valid expiry date (MM/YY)"
    }

    if (!cardData.cvv || cardData.cvv.length !== 3) {
      newErrors.cvv = "Please enter a valid 3-digit CVV"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsValidating(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simulate success (90% success rate for demo)
      if (Math.random() > 0.1) {
        onSuccess()
      } else {
        onError("Payment declined. Please try again.")
      }
    } catch (error) {
      onError("An error occurred during payment processing")
    } finally {
      setIsValidating(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Card Number */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <Label htmlFor="cardNumber" className="text-white">
          Card Number
        </Label>
        <Input
          id="cardNumber"
          value={cardData.cardNumber}
          onChange={handleCardNumberChange}
          placeholder="1234 5678 9012 3456"
          className={`bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white placeholder:text-gray-500 ${
            errors.cardNumber ? "border-red-500/50" : ""
          }`}
          disabled={isProcessing || isValidating}
        />
        {errors.cardNumber && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm flex items-center gap-1"
          >
            <AlertCircle className="w-4 h-4" />
            {errors.cardNumber}
          </motion.p>
        )}
      </motion.div>

      {/* Cardholder Name */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2"
      >
        <Label htmlFor="cardName" className="text-white">
          Cardholder Name
        </Label>
        <Input
          id="cardName"
          value={cardData.cardName}
          onChange={(e) => {
            setCardData((prev) => ({ ...prev, cardName: e.target.value }))
            setErrors((prev) => ({ ...prev, cardName: "" }))
          }}
          placeholder="John Doe"
          className={`bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white placeholder:text-gray-500 ${
            errors.cardName ? "border-red-500/50" : ""
          }`}
          disabled={isProcessing || isValidating}
        />
        {errors.cardName && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm flex items-center gap-1"
          >
            <AlertCircle className="w-4 h-4" />
            {errors.cardName}
          </motion.p>
        )}
      </motion.div>

      {/* Expiry and CVV */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2"
        >
          <Label htmlFor="expiryDate" className="text-white">
            Expiry Date
          </Label>
          <Input
            id="expiryDate"
            value={cardData.expiryDate}
            onChange={handleExpiryChange}
            placeholder="MM/YY"
            className={`bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white placeholder:text-gray-500 ${
              errors.expiryDate ? "border-red-500/50" : ""
            }`}
            disabled={isProcessing || isValidating}
          />
          {errors.expiryDate && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm flex items-center gap-1"
            >
              <AlertCircle className="w-4 h-4" />
              {errors.expiryDate}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-2"
        >
          <Label htmlFor="cvv" className="text-white">
            CVV
          </Label>
          <Input
            id="cvv"
            value={cardData.cvv}
            onChange={handleCVVChange}
            placeholder="123"
            maxLength={3}
            className={`bg-black/50 border-cyan-500/30 focus:border-cyan-500 transition-colors text-white placeholder:text-gray-500 ${
              errors.cvv ? "border-red-500/50" : ""
            }`}
            disabled={isProcessing || isValidating}
          />
          {errors.cvv && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm flex items-center gap-1"
            >
              <AlertCircle className="w-4 h-4" />
              {errors.cvv}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Security Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 flex items-start gap-3"
      >
        <Lock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-gray-300">
          <p className="font-semibold text-white mb-1">Secure Payment</p>
          <p>Your payment information is encrypted and secure. We never store your full card details.</p>
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button
          type="submit"
          disabled={isProcessing || isValidating}
          className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-none hover:opacity-90 transition-opacity py-6 text-lg font-semibold"
        >
          {isValidating ? (
            <motion.div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              Processing Payment...
            </motion.div>
          ) : (
            `Pay ₹${amount.toFixed(2)}`
          )}
        </Button>
      </motion.div>

      {/* Test Card Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-black/50 border border-cyan-500/20 rounded-lg p-4 text-sm text-gray-400"
      >
        <p className="font-semibold text-white mb-2">Test Card Numbers:</p>
        <p>Visa: 4242 4242 4242 4242</p>
        <p>Mastercard: 5555 5555 5555 4444</p>
        <p>Any future date for expiry, any 3 digits for CVV</p>
      </motion.div>
    </form>
  )
}
