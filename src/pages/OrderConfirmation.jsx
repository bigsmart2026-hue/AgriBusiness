import { useLocation, Link } from 'react-router-dom'
import { CheckCircle, Sprout, Package, MapPin, Phone, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import OrderStatus from '../components/OrderStatus'
import { parsePrice } from '../store/cartStore'

export default function OrderConfirmation() {
  const { state } = useLocation()

  if (!state) {
    return (
      <div className="container-max px-4 py-24 text-center">
        <Package className="w-12 h-12 text-gray-200 mx-auto" />
        <h1 className="mt-4 text-2xl font-bold text-gray-800">No order found</h1>
        <p className="mt-2 text-gray-500">This page is only reached after placing an order.</p>
        <Link to="/shop" className="inline-block mt-6 bg-farm-green text-white px-6 py-3 rounded-full font-semibold hover:bg-farm-green-light transition-colors">
          Browse Shop
        </Link>
      </div>
    )
  }

  const { customer, items, subtotal, discountAmount, deliveryFee, total, discountCode, orderId, estimatedDelivery } = state

  return (
    <div>
      <div className="bg-linear-to-br from-farm-green-dark via-farm-green to-farm-green-light py-10 md:py-14">
        <div className="container-max px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4"
          >
            <CheckCircle className="w-8 h-8 text-farm-gold" />
          </motion.div>
          <h1 className="display-serif text-3xl md:text-4xl text-white">Order Placed Successfully!</h1>
          <p className="text-white/80 mt-2">Thank you for your order, {customer.fullName.split(' ')[0]}!</p>
          <p className="text-farm-gold font-semibold mt-1">Order ID: {orderId}</p>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-100 p-6"
        >
          <h2 className="font-bold text-farm-green-dark mb-4">Order Status</h2>
          <OrderStatus currentStatus="pending-payment" />
          <p className="mt-4 text-xs text-gray-400">
            Estimated delivery: <span className="font-semibold text-gray-600">{estimatedDelivery}</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl border border-gray-100 p-6"
          >
            <h2 className="font-bold text-farm-green-dark mb-4">Customer Details</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-farm-green/10 flex items-center justify-center shrink-0">
                  <Sprout className="w-4 h-4 text-farm-green" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Name</p>
                  <p className="font-medium text-gray-800">{customer.fullName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-farm-green/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-farm-green" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Phone</p>
                  <p className="font-medium text-gray-800">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-farm-green/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-farm-green" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Email</p>
                  <p className="font-medium text-gray-800">{customer.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-farm-green/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-farm-green" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Delivery Address</p>
                  <p className="font-medium text-gray-800">{customer.address}, {customer.city}, {customer.state}</p>
                  {customer.deliveryInstructions && (
                    <p className="text-xs text-gray-400 mt-0.5">Note: {customer.deliveryInstructions}</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl border border-gray-100 p-6"
          >
            <h2 className="font-bold text-farm-green-dark mb-4">Order Summary</h2>
            <div className="divide-y divide-gray-100">
              {items.map((item) => {
                const price = parsePrice(item.product.salePrice || item.product.price)
                return (
                  <div key={item.product.id} className="flex items-center justify-between py-2.5 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-800 truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-800 shrink-0 ml-2">₦{(price * item.quantity).toLocaleString()}</p>
                  </div>
                )
              })}
            </div>
            <hr className="border-gray-100 my-3" />
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">₦{subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({discountCode})</span>
                  <span className="font-semibold">-₦{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Delivery</span>
                <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : ''}`}>
                  {deliveryFee === 0 ? 'Free' : `₦${deliveryFee.toLocaleString()}`}
                </span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between text-base">
                <span className="font-bold text-gray-800">Total</span>
                <span className="font-bold text-farm-green-dark">₦{total.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center justify-center gap-4 pb-8">
          <Link
            to="/shop"
            className="bg-farm-green text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-farm-green-light transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
