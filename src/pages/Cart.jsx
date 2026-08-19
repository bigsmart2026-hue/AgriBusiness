import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingCart, Minus, Plus, Trash2, ArrowLeft, X, Tag,
  Truck, Shield, RotateCcw, CreditCard, Package,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useCartStore, parsePrice } from '../store/cartStore'
import { productImage } from '../lib/productImages'

export default function Cart() {
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const applyDiscount = useCartStore((s) => s.applyDiscount)
  const removeDiscount = useCartStore((s) => s.removeDiscount)
  const clearCart = useCartStore((s) => s.clearCart)
  const getSubtotal = useCartStore((s) => s.getSubtotal)
  const getDiscountAmount = useCartStore((s) => s.getDiscountAmount)
  const getDeliveryFee = useCartStore((s) => s.getDeliveryFee)
  const getTotal = useCartStore((s) => s.getTotal)
  const getDiscountInfo = useCartStore((s) => s.getDiscountInfo)

  const [discountInput, setDiscountInput] = useState('')
  const [discountMsg, setDiscountMsg] = useState(null)
  const [isApplying, setIsApplying] = useState(false)

  const subtotal = getSubtotal()
  const discountAmount = getDiscountAmount()
  const deliveryFee = getDeliveryFee()
  const total = getTotal()
  const discountInfo = getDiscountInfo()

  const handleApplyDiscount = () => {
    if (!discountInput.trim()) return
    setIsApplying(true)
    const result = applyDiscount(discountInput)
    setDiscountMsg(result)
    if (result.success) setDiscountInput('')
    setIsApplying(false)
  }

  return (
    <div>
      <div className="bg-linear-to-br from-farm-green-dark via-farm-green to-farm-green-light py-10 md:py-14">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-7 h-7 text-farm-gold" />
            <h1 className="display-serif text-3xl md:text-4xl text-white">Shopping Cart</h1>
          </div>
          <p className="text-white/80 mt-1">
            {items.length === 0
              ? 'Your cart is empty'
              : `${items.reduce((s, i) => s + i.quantity, 0)} item(s) in your cart`
            }
          </p>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-8">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Package className="w-16 h-16 text-gray-200 mx-auto" />
            <h2 className="mt-4 text-xl font-bold text-gray-800">Your cart is empty</h2>
            <p className="mt-2 text-gray-500">Start adding farm-fresh products to your cart</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-6 bg-farm-green text-white font-semibold px-6 py-3 rounded-full hover:bg-farm-green-light transition-colors"
            >
              Browse Products
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => {
                const price = parsePrice(item.product.salePrice || item.product.price)
                return (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03 }}
                    className="flex gap-4 p-4 rounded-xl border border-gray-100 bg-white"
                  >
                    <Link
                      to={`/shop/product/${item.product.slug}`}
                      className="w-20 h-20 rounded-lg bg-gray-50 overflow-hidden shrink-0"
                    >
                      <img
                        src={productImage(item.product)}
                        alt={item.product.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/shop/product/${item.product.slug}`}
                        className="font-semibold text-gray-800 hover:text-farm-green transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-400 mt-0.5">Unit: {item.product.unit}</p>
                      <p className="text-lg font-bold text-farm-green-dark mt-1">
                        ₦{price.toLocaleString()}
                        {item.product.oldPrice && (
                          <span className="ml-2 text-sm text-gray-400 line-through">
                            {item.product.oldPrice}
                          </span>
                        )}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-12 text-center text-sm font-semibold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors"
                            disabled={item.quantity >= item.product.stockQuantity}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="flex items-center gap-1 text-sm text-red-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-farm-green-dark text-lg">
                        ₦{(price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </motion.div>
                )
              })}

              <div className="flex items-center justify-between pt-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-farm-green transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-sm text-red-400 hover:text-red-600 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
                  <h3 className="font-bold text-gray-800">Order Summary</h3>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-semibold text-gray-800">₦{subtotal.toLocaleString()}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span className="flex items-center gap-1">
                          <Tag className="w-3.5 h-3.5" /> Discount ({discountInfo?.code})
                        </span>
                        <span className="font-semibold">-₦{discountAmount.toLocaleString()}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span className="flex items-center gap-1 text-gray-500">
                        <Truck className="w-3.5 h-3.5" /> Delivery
                      </span>
                      <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-800'}`}>
                        {deliveryFee === 0 ? 'Free' : `₦${deliveryFee.toLocaleString()}`}
                      </span>
                    </div>

                    <hr className="border-gray-100" />

                    <div className="flex justify-between text-base">
                      <span className="font-bold text-gray-800">Total</span>
                      <span className="font-bold text-farm-green-dark text-lg">₦{total.toLocaleString()}</span>
                    </div>

                    <p className="text-xs text-gray-400 leading-tight text-center">
                      *Final prices verified at checkout. Cart prices are estimates.
                    </p>
                  </div>

                  <Link
                    to="/checkout"
                    className="block w-full text-center bg-farm-green text-white py-3 rounded-xl font-bold hover:bg-farm-green-light transition-colors"
                  >
                    Proceed to Checkout
                  </Link>

                  <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Secure</span>
                    <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Returns</span>
                    <span className="flex items-center gap-1"><CreditCard className="w-3 h-3" /> Pay on Delivery</span>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-100 p-5">
                  <h3 className="font-bold text-gray-800 mb-3">Apply Discount Code</h3>
                  {discountInfo ? (
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-semibold text-green-700">{discountInfo.code}</span>
                        {discountInfo.type === 'percentage' && (
                          <span className="text-xs text-green-500">({discountInfo.value}% off)</span>
                        )}
                        {discountInfo.type === 'fixed' && (
                          <span className="text-xs text-green-500">(₦{discountInfo.value.toLocaleString()} off)</span>
                        )}
                        {discountInfo.type === 'free_delivery' && (
                          <span className="text-xs text-green-500">(Free delivery)</span>
                        )}
                      </div>
                      <button onClick={removeDiscount} className="text-green-600 hover:text-green-800">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code"
                        value={discountInput}
                        onChange={(e) => setDiscountInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleApplyDiscount()}
                        className="flex-1 px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-farm-green transition-colors"
                      />
                      <button
                        onClick={handleApplyDiscount}
                        disabled={isApplying || !discountInput.trim()}
                        className="px-4 py-2.5 bg-farm-green text-white text-sm font-semibold rounded-lg hover:bg-farm-green-light disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  )}

                  {discountMsg && (
                    <p className={`mt-2 text-xs ${discountMsg.success ? 'text-green-600' : 'text-red-500'}`}>
                      {discountMsg.message}
                    </p>
                  )}

                  <div className="mt-3 space-y-1">
                    <p className="text-xs text-gray-400">Try: <span className="font-mono bg-gray-50 px-1.5 py-0.5 rounded text-gray-500">FARM10</span> (10% off)</p>
                    <p className="text-xs text-gray-400">Try: <span className="font-mono bg-gray-50 px-1.5 py-0.5 rounded text-gray-500">FRESH20</span> (₦2,000 off)</p>
                    <p className="text-xs text-gray-400">Try: <span className="font-mono bg-gray-50 px-1.5 py-0.5 rounded text-gray-500">FREEDEL</span> (Free delivery)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
