import { useState, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, Check, CreditCard, Truck,
  MapPin, Phone, Mail, User, FileText, ShoppingBag,
  Shield, RotateCcw, Lock, Building, MapPinned,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore, parsePrice } from '../store/cartStore'
import { useSalesStore } from '../store/salesStore'
import { productImage } from '../lib/productImages'

const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT (Abuja)', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
]

export default function Checkout() {
  const navigate = useNavigate()
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)
  const getSubtotal = useCartStore((s) => s.getSubtotal)
  const getDiscountAmount = useCartStore((s) => s.getDiscountAmount)
  const getDeliveryFee = useCartStore((s) => s.getDeliveryFee)
  const getTotal = useCartStore((s) => s.getTotal)
  const getDiscountInfo = useCartStore((s) => s.getDiscountInfo)

  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    deliveryInstructions: '',
  })

  const update = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const subtotal = getSubtotal()
  const discountAmount = getDiscountAmount()
  const deliveryFee = getDeliveryFee()
  const total = getTotal()
  const discountInfo = getDiscountInfo()

  const errors = useMemo(() => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    else if (!/^0\d{10}$/.test(form.phone.replace(/\s/g, '')))
      errs.phone = 'Enter a valid 11-digit Nigerian number'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Enter a valid email address'
    if (!form.address.trim()) errs.address = 'Delivery address is required'
    if (!form.city.trim()) errs.city = 'City is required'
    if (!form.state) errs.state = 'Please select a state'
    return errs
  }, [form])

  const stepErrors = (s) => {
    if (s === 1) {
      const e = {}
      if (errors.fullName) e.fullName = errors.fullName
      if (errors.phone) e.phone = errors.phone
      if (errors.email) e.email = errors.email
      return e
    }
    if (s === 2) {
      const e = {}
      if (errors.address) e.address = errors.address
      if (errors.city) e.city = errors.city
      if (errors.state) e.state = errors.state
      return e
    }
    return {}
  }

  const canProceed = (s) => Object.keys(stepErrors(s)).length === 0

  const handlePlaceOrder = () => {
    setSubmitting(true)
    setTimeout(() => {
      const orderId = 'ABF-' + Date.now().toString(36).toUpperCase()
      useSalesStore.getState().addOrder({
        orderId,
        customer: { ...form },
        items: items.map((it) => ({
          id: it.product.id,
          name: it.product.name,
          quantity: it.quantity,
          price: parsePrice(it.product.salePrice || it.product.price),
        })),
        subtotal,
        discountAmount,
        deliveryFee,
        total,
        discountCode: discountInfo?.code || null,
        status: 'pending',
        paymentMethod: 'pay_on_delivery',
        paymentStatus: 'unpaid',
        deliveryStatus: 'pending',
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      })
      clearCart()
      setSubmitting(false)
      navigate('/order-confirmation', {
        state: {
          customer: { ...form },
          items: [...items],
          subtotal,
          discountAmount,
          deliveryFee,
          total,
          discountCode: discountInfo?.code || null,
          orderId,
          estimatedDelivery: new Date(
            Date.now() + 3 * 24 * 60 * 60 * 1000
          ).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          }),
        },
      })
    }, 1500)
  }

  if (items.length === 0 && !submitting) {
    return (
      <div className="container-max px-4 py-24 text-center">
          <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto" />
          <h1 className="mt-4 text-2xl font-bold text-gray-800">Your cart is empty</h1>
          <p className="mt-2 text-gray-500">Add products before checking out.</p>
          <Link
            to="/shop"
            className="inline-block mt-6 bg-farm-green text-white px-6 py-3 rounded-full font-semibold hover:bg-farm-green-light transition-colors"
          >
            Browse Shop
          </Link>
        </div>
    )
  }

  return (
    <div>
      <div className="bg-linear-to-br from-farm-green-dark via-farm-green to-farm-green-light py-10 md:py-14">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-farm-gold" />
            <h1 className="display-serif text-3xl md:text-4xl text-white">Checkout</h1>
          </div>
          <p className="text-white/80 mt-1">Complete your order in a few steps</p>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center mb-8">
          {[
            { num: 1, label: 'Information', icon: User },
            { num: 2, label: 'Delivery', icon: Truck },
            { num: 3, label: 'Summary', icon: FileText },
            { num: 4, label: 'Payment', icon: CreditCard },
          ].map((s, i) => {
            const active = step === s.num
            const done = step > s.num
            return (
              <div key={s.num} className="flex items-center">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  active ? 'bg-farm-green text-white' : done ? 'bg-farm-green/10 text-farm-green' : 'text-gray-400'
                }`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    active ? 'bg-white/20' : done ? 'bg-farm-green text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {done ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </div>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
                {i < 3 && <div className={`w-6 sm:w-10 h-0.5 mx-1 ${step > s.num ? 'bg-farm-green' : 'bg-gray-200'}`} />}
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {step === 1 && (
                  <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-farm-green-dark mb-1">Customer Information</h2>
                    <p className="text-sm text-gray-400 mb-6">Who is placing this order?</p>
                    <div className="space-y-4">
                      <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                          <User className="w-4 h-4 text-farm-green" /> Full Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Chidi Okonkwo"
                          value={form.fullName}
                          onChange={(e) => update('fullName', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                            errors.fullName ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-farm-green'
                          }`}
                        />
                        {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                          <Phone className="w-4 h-4 text-farm-green" /> Phone <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 08031234567"
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                            errors.phone ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-farm-green'
                          }`}
                        />
                        {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                          <Mail className="w-4 h-4 text-farm-green" /> Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. chidi@example.com"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                            errors.email ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-farm-green'
                          }`}
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-farm-green-dark mb-1">Delivery Details</h2>
                    <p className="text-sm text-gray-400 mb-6">Where should we deliver your order?</p>
                    <div className="space-y-4">
                      <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                          <MapPin className="w-4 h-4 text-farm-green" /> Delivery Address <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="House number, street name"
                          value={form.address}
                          onChange={(e) => update('address', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                            errors.address ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-farm-green'
                          }`}
                        />
                        {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address}</p>}
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                            <Building className="w-4 h-4 text-farm-green" /> City <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Ikeja"
                            value={form.city}
                            onChange={(e) => update('city', e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                              errors.city ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-farm-green'
                            }`}
                          />
                          {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
                        </div>
                        <div>
                          <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                            <MapPinned className="w-4 h-4 text-farm-green" /> State <span className="text-red-400">*</span>
                          </label>
                          <select
                            value={form.state}
                            onChange={(e) => update('state', e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors bg-white ${
                              errors.state ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-farm-green'
                            }`}
                          >
                            <option value="">Select a state</option>
                            {nigerianStates.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {errors.state && <p className="mt-1 text-xs text-red-500">{errors.state}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
                          <FileText className="w-4 h-4 text-farm-green" /> Delivery Instructions
                        </label>
                        <textarea
                          placeholder="Optional: landmark, gate code, special instructions..."
                          value={form.deliveryInstructions}
                          onChange={(e) => update('deliveryInstructions', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors resize-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-farm-green-dark mb-1">Order Summary</h2>
                    <p className="text-sm text-gray-400 mb-6">Review your order before payment</p>
                    <div className="divide-y divide-gray-100">
                      {items.map((item) => {
                        const price = parsePrice(item.product.salePrice || item.product.price)
                        return (
                          <div key={item.product.id} className="flex items-center gap-3 py-3">
                            <div className="w-12 h-12 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                              <img
                                src={productImage(item.product)}
                                alt={item.product.name}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-800 line-clamp-1">{item.product.name}</p>
                              <p className="text-xs text-gray-400">Qty: {item.quantity} × ₦{price.toLocaleString()}</p>
                            </div>
                            <p className="text-sm font-bold text-farm-green-dark">₦{(price * item.quantity).toLocaleString()}</p>
                          </div>
                        )
                      })}
                    </div>

                    <div className="mt-4 p-4 rounded-xl bg-farm-cream">
                      <h3 className="font-bold text-farm-green-dark text-sm mb-2">Delivery Note</h3>
                      <div className="space-y-1.5 text-xs text-gray-600">
                        <p><span className="font-medium">Address:</span> {form.address}, {form.city}, {form.state}</p>
                        {form.deliveryInstructions && (
                          <p><span className="font-medium">Instructions:</span> {form.deliveryInstructions}</p>
                        )}
                        <p className="text-farm-green font-medium">Estimated delivery: 2-3 business days</p>
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-farm-green-dark mb-1">Payment</h2>
                    <p className="text-sm text-gray-400 mb-6">Choose a payment method</p>

                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-farm-green bg-farm-green/5 cursor-pointer">
                        <input type="radio" name="payment" className="accent-farm-green" defaultChecked />
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">Pay on Delivery</p>
                          <p className="text-xs text-gray-400 mt-0.5">Pay with cash or transfer when your order arrives</p>
                        </div>
                      </label>
                      <div className="p-4 rounded-xl border border-gray-200 opacity-50 cursor-not-allowed">
                        <div className="flex items-center gap-3">
                          <input type="radio" name="payment" className="accent-farm-green" disabled />
                          <div>
                            <p className="font-semibold text-gray-400 text-sm">Card Payment</p>
                            <p className="text-xs text-gray-400 mt-0.5">Coming soon</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl border border-gray-200 opacity-50 cursor-not-allowed">
                        <div className="flex items-center gap-3">
                          <input type="radio" name="payment" className="accent-farm-green" disabled />
                          <div>
                            <p className="font-semibold text-gray-400 text-sm">Bank Transfer</p>
                            <p className="text-xs text-gray-400 mt-0.5">Coming soon</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
                      <p className="text-xs text-amber-800 leading-relaxed">
                        <strong>Note:</strong> Pay on Delivery is currently the only available option.
                        Card and bank transfer payments will be available after integration with
                        a Nigerian payment provider (Paystack, Flutterwave, or Interswitch).
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Secure</span>
                      <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Protected</span>
                      <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> 24h Returns</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-6">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-farm-green transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-farm-green transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back to Cart
                </Link>
              )}
              {step < 4 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed(step)}
                  className="inline-flex items-center gap-1.5 bg-farm-green text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-farm-green-light disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-farm-gold text-farm-green-dark font-bold px-8 py-3 rounded-full text-sm hover:bg-farm-orange disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? (
                    <>Processing...</>
                  ) : (
                    <>Place Order — ₦{total.toLocaleString()}</>
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-xl border border-gray-100 p-5 space-y-4">
              <h3 className="font-bold text-gray-800">Order Summary</h3>

              <div className="space-y-2 text-sm">
                {items.map((item) => {
                  const price = parsePrice(item.product.salePrice || item.product.price)
                  return (
                    <div key={item.product.id} className="flex justify-between text-xs">
                      <span className="text-gray-500 truncate max-w-[180px]">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-gray-800 shrink-0">
                        ₦{(price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  )
                })}
              </div>

              <hr className="border-gray-100" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold text-gray-800">₦{subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({discountInfo?.code})</span>
                    <span className="font-semibold">-₦{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="flex items-center gap-1 text-gray-500">
                    <Truck className="w-3 h-3" /> Delivery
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
              </div>

              <p className="text-xs text-gray-400 text-center">
                *Final prices verified when order is created
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
