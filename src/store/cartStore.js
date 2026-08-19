import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const parsePrice = (price) => {
  if (typeof price === 'number') return price
  return Number(String(price).replace(/[^0-9.]/g, ''))
}

const discountCodes = {
  FARM10: { type: 'percentage', value: 10, label: 'FARM10' },
  FRESH20: { type: 'fixed', value: 2000, label: 'FRESH20' },
  FREEDEL: { type: 'free_delivery', value: 0, label: 'FREEDEL' },
}

const DELIVERY_FEE = 1500
const FREE_DELIVERY_THRESHOLD = 10000

const getDeliveryFee = (subtotal, appliedCode) => {
  if (appliedCode && discountCodes[appliedCode]?.type === 'free_delivery') return 0
  if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0
  return DELIVERY_FEE
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      discountCode: null,

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: Math.min(i.quantity + quantity, product.stockQuantity) }
                  : i
              ),
            }
          }
          return { items: [...state.items, { product, quantity }] }
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId
              ? { ...i, quantity: Math.max(1, Math.min(quantity, i.product.stockQuantity)) }
              : i
          ),
        })),

      clearCart: () => set({ items: [], discountCode: null }),

      applyDiscount: (code) => {
        const normalized = code.toUpperCase().trim()
        if (discountCodes[normalized]) {
          set({ discountCode: normalized })
          return { success: true, message: `Discount "${normalized}" applied!` }
        }
        return { success: false, message: 'Invalid discount code.' }
      },

      removeDiscount: () => set({ discountCode: null }),

      getSubtotal: () => {
        const { items } = get()
        return items.reduce((sum, item) => {
          const price = parsePrice(item.product.salePrice || item.product.price)
          return sum + price * item.quantity
        }, 0)
      },

      getDiscountAmount: () => {
        const { discountCode } = get()
        if (!discountCode) return 0
        const code = discountCodes[discountCode]
        if (!code) return 0
        if (code.type === 'free_delivery') return 0
        const subtotal = get().getSubtotal()
        if (code.type === 'percentage') return Math.round(subtotal * (code.value / 100))
        if (code.type === 'fixed') return Math.min(code.value, subtotal)
        return 0
      },

      getDeliveryFee: () => {
        const { discountCode } = get()
        const subtotal = get().getSubtotal()
        return getDeliveryFee(subtotal, discountCode)
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const discount = get().getDiscountAmount()
        const delivery = get().getDeliveryFee()
        return Math.max(0, subtotal - discount + delivery)
      },

      getItemCount: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0)
      },

      getDiscountInfo: () => {
        const { discountCode } = get()
        if (!discountCode) return null
        const code = discountCodes[discountCode]
        if (!code) return null
        return {
          code: code.label,
          type: code.type,
          value: code.value,
          amount: get().getDiscountAmount(),
        }
      },
    }),
    { name: 'agri-cart' }
  )
)
