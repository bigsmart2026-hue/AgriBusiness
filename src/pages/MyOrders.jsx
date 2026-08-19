import { motion } from 'framer-motion'
import { Package, ShoppingBag, Truck, Clock, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSalesStore } from '../store/salesStore'
import { useAuthStore } from '../store/authStore'

const statusStyles = {
  pending: { label: 'Pending', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  confirmed: { label: 'Confirmed', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  processing: { label: 'Processing', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  completed: { label: 'Completed', cls: 'bg-green-50 text-green-700 border-green-200' },
  cancelled: { label: 'Cancelled', cls: 'bg-red-50 text-red-700 border-red-200' },
}

export default function MyOrders() {
  const orders = useSalesStore((s) => s.orders)
  const profile = useAuthStore((s) => s.profile)

  const myOrders = profile?.email
    ? orders.filter(
        (o) =>
          o.customer?.email?.toLowerCase() === profile.email.toLowerCase()
      )
    : orders

  const sorted = [...myOrders].sort((a, b) =>
    (b.createdAt || '').localeCompare(a.createdAt || '')
  )

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-linear-to-br from-farm-green-dark via-farm-green to-farm-green-light py-10 md:py-14">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Package className="w-7 h-7 text-farm-gold" />
            <h1 className="display-serif text-3xl md:text-4xl text-white">My Orders</h1>
          </div>
          <p className="text-white/80 mt-1">
            {sorted.length
              ? `${sorted.length} order${sorted.length > 1 ? 's' : ''} placed`
              : 'Track everything you have ordered from the farm'}
          </p>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-10">
        {sorted.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto" />
            <h2 className="display-serif mt-4 text-3xl text-gray-800">No orders yet</h2>
            <p className="mt-3 text-gray-500">When you place an order, it will show up here.</p>
            <Link
              to="/shop"
              className="inline-block mt-6 bg-farm-green text-white px-6 py-3 rounded-full font-semibold hover:bg-farm-green-light transition-colors"
            >
              Browse Shop
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {sorted.map((order) => {
              const st = statusStyles[order.status] || statusStyles.pending
              const itemCount = (order.items || []).reduce(
                (n, i) => n + Number(i.quantity || 0),
                0
              )
              return (
                <motion.div
                  key={order.orderId || order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-800">{order.orderId}</span>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${st.cls}`}>
                          {st.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : 'Just now'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-farm-green-dark text-lg">
                        ₦{Number(order.total || 0).toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-400">
                        {itemCount} item{itemCount > 1 ? 's' : ''} ·{' '}
                        {order.paymentStatus === 'paid' ? 'Paid' : 'Pay on delivery'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gray-300" />
                      Placed {order.createdAt ? new Date(order.createdAt).toLocaleTimeString() : ''}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-gray-300" />
                      Delivery: {order.customer?.city || '—'}, {order.customer?.state || '—'}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gray-300" />
                      {order.deliveryStatus === 'delivered' ? 'Delivered' : 'In progress'}
                    </span>
                    <Link
                      to="/order-tracking"
                      state={{ orderId: order.orderId }}
                      className="ml-auto text-farm-green font-semibold hover:underline"
                    >
                      Track order
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}