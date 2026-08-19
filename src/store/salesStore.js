import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useSalesStore = create(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (data) => {
        const order = {
          id: data.id || data.orderId || 'ORD-' + Date.now().toString(36).toUpperCase(),
          date: data.date || (data.createdAt ? data.createdAt.split('T')[0] : new Date().toISOString().split('T')[0]),
          customerName: data.customerName || data.customer?.name || data.customer?.fullName || '',
          customerContact: data.customerContact || data.customer?.phone || data.customer?.email || '',
          customer: data.customer || null,
          items: data.items || [],
          subtotal: Number(data.subtotal) || 0,
          discount: Number(data.discount) || Number(data.discountAmount) || 0,
          deliveryFee: Number(data.deliveryFee) || 0,
          total: Number(data.total) || 0,
          paymentMethod: data.paymentMethod || 'cash',
          paymentStatus: data.paymentStatus || 'paid',
          status: data.status || (data.paymentStatus === 'pending' ? 'pending' : 'confirmed'),
          deliveryStatus: data.deliveryStatus || 'pending',
          staff: data.staff || '',
          notes: data.notes || '',
          estimatedDelivery: data.estimatedDelivery || '',
          createdAt: data.createdAt || new Date().toISOString(),
        }
        set((state) => ({ orders: [order, ...state.orders] }))
      },

      updateOrder: (id, updates) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, ...updates } : o)),
        })),

      deleteOrder: (id) =>
        set((state) => ({
          orders: state.orders.filter((o) => o.id !== id),
        })),

      getDashboard: () => {
        const orders = get().orders
        const now = new Date()
        const today = now.toISOString().split('T')[0]
        const startOfWeek = new Date(now)
        startOfWeek.setDate(now.getDate() - now.getDay())
        const weekStr = startOfWeek.toISOString().split('T')[0]
        const thisMonth = now.getMonth()
        const thisYear = now.getFullYear()

        let totalRevenue = 0, todayRevenue = 0, weekRevenue = 0, monthRevenue = 0
        let todayCount = 0, weekCount = 0, monthCount = 0

        const productSales = {}
        const categorySales = {}
        const staffSales = {}

        for (const o of orders) {
          totalRevenue += o.total
          const d = o.date

          if (d === today) { todayRevenue += o.total; todayCount++ }
          if (d >= weekStr) { weekRevenue += o.total; weekCount++ }
          const od = new Date(d)
          if (od.getMonth() === thisMonth && od.getFullYear() === thisYear) { monthRevenue += o.total; monthCount++ }

          if (o.staff) {
            staffSales[o.staff] = (staffSales[o.staff] || 0) + o.total
          }

          for (const item of (o.items || [])) {
            const pName = item.productName || item.name || 'Unknown'
            const qty = Number(item.quantity) || 0
            const rev = Number(item.total) || (Number(item.unitPrice) * qty) || 0
            productSales[pName] = (productSales[pName] || 0) + rev

            const cat = item.category || 'General'
            categorySales[cat] = (categorySales[cat] || 0) + rev
          }
        }

        const sortedProducts = Object.entries(productSales).sort((a, b) => b[1] - a[1])
        const sortedCategories = Object.entries(categorySales).sort((a, b) => b[1] - a[1])
        const sortedStaff = Object.entries(staffSales).sort((a, b) => b[1] - a[1])
        const avgOrderValue = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0
        const bestSeller = sortedProducts[0]?.[0] || '—'

        return {
          totalRevenue, totalOrders: orders.length, avgOrderValue, bestSeller,
          todayRevenue, todayCount,
          weekRevenue, weekCount,
          monthRevenue, monthCount,
          topProducts: sortedProducts.slice(0, 10),
          topCategories: sortedCategories.slice(0, 10),
          topStaff: sortedStaff.slice(0, 10),
          pendingOrders: orders.filter((o) => o.paymentStatus === 'pending').length,
        }
      },
    }),
    { name: 'agri-sales' }
  )
)

export const paymentMethods = [
  { value: 'cash', label: 'Cash' },
  { value: 'transfer', label: 'Bank Transfer' },
  { value: 'pos', label: 'POS' },
  { value: 'ussd', label: 'USSD' },
  { value: 'credit', label: 'Credit' },
  { value: 'other', label: 'Other' },
]

export const paymentStatuses = [
  { value: 'paid', label: 'Paid', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'pending', label: 'Pending', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { value: 'partial', label: 'Partial', color: 'text-blue-600', bg: 'bg-blue-100' },
]

export const sampleProducts = [
  { name: 'Live Chicken (Broiler)', category: 'Poultry', price: 3500 },
  { name: 'Live Chicken (Layer)', category: 'Poultry', price: 4000 },
  { name: 'Turkey (Live)', category: 'Turkeys', price: 8000 },
  { name: 'Catfish (Live)', category: 'Fish', price: 1500 },
  { name: 'Catfish (Smoked)', category: 'Fish', price: 2500 },
  { name: 'Eggs (Crate)', category: 'Poultry', price: 1800 },
  { name: 'Day-Old Chicks', category: 'Poultry', price: 500 },
  { name: 'Fingerlings', category: 'Fish', price: 50 },
  { name: 'Goat (Live)', category: 'Livestock', price: 25000 },
  { name: 'Sheep (Live)', category: 'Livestock', price: 35000 },
  { name: 'Rabbit (Live)', category: 'Livestock', price: 5000 },
  { name: 'Puppy', category: 'Pets', price: 15000 },
  { name: 'Fish Feed (25kg)', category: 'Feed', price: 12000 },
  { name: 'Poultry Feed (25kg)', category: 'Feed', price: 8500 },
  { name: 'Organic Veggies (Basket)', category: 'Produce', price: 3000 },
]
