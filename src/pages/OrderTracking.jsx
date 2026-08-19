import { motion } from 'framer-motion'
import { Truck } from 'lucide-react'

export default function OrderTracking() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Truck className="w-12 h-12 text-agri-600 mx-auto" />
          <h1 className="display-serif mt-4 text-4xl text-stone-800">Order Tracking</h1>
          <p className="mt-3 text-stone-500">Enter your order ID to track your delivery.</p>
        </motion.div>
      </div>
    </div>
  )
}
