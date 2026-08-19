import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'
import { useCartStore, parsePrice } from '../store/cartStore'
import { productImage } from '../lib/productImages'

export default function CartDrawer({ open, onClose }) {
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const getSubtotal = useCartStore((s) => s.getSubtotal)
  const getItemCount = useCartStore((s) => s.getItemCount)
  const subtotal = getSubtotal()
  const count = getItemCount()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col shadow-modal"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-stone-100 shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-agri-600" />
                <span className="font-bold text-stone-800">Cart ({count})</span>
              </div>
              <button onClick={onClose} aria-label="Close cart" className="p-1.5 rounded-xl text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
                <div className="w-14 h-14 rounded-2xl bg-stone-50 flex items-center justify-center mb-3">
                  <ShoppingCart className="w-7 h-7 text-stone-300" />
                </div>
                <p className="text-stone-500 font-medium">Your cart is empty</p>
                <p className="text-sm text-stone-400 mt-1">Add some farm-fresh products!</p>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="btn-primary mt-4"
                >
                  Browse Shop
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 scrollbar-thin">
                  {items.map((item) => {
                    const price = parsePrice(item.product.salePrice || item.product.price)
                    return (
                      <div
                        key={item.product.id}
                        className="flex gap-3 p-3 rounded-xl border border-stone-100 card-hover"
                      >
                        <div className="w-16 h-16 rounded-xl bg-stone-50 shrink-0 overflow-hidden">
                          <img
                            src={productImage(item.product)}
                            alt={item.product.name}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/shop/product/${item.product.slug}`}
                            onClick={onClose}
                            className="text-sm font-semibold text-stone-800 hover:text-agri-600 transition-colors line-clamp-1"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm font-bold text-stone-800 mt-0.5">
                            ₦{(price * item.quantity).toLocaleString()}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-stone-50 text-stone-500 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold text-stone-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-stone-50 text-stone-500 transition-colors"
                                disabled={item.quantity >= item.product.stockQuantity}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="p-1.5 rounded-lg text-stone-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="shrink-0 border-t border-stone-100 px-5 py-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-500">Subtotal</span>
                    <span className="font-semibold text-stone-800">₦{subtotal.toLocaleString()}</span>
                  </div>
                  <Link
                    to="/cart"
                    onClick={onClose}
                    className="btn-primary w-full"
                  >
                    View Cart & Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
