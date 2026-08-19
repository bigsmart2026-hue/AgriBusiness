import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useSalesStore } from './salesStore'

export const useCustomerStore = create(
  persist(
    (set, get) => ({
      customers: [],

      addCustomer: (data) => {
        const customer = {
          id: 'CUST-' + Date.now().toString(36).toUpperCase(),
          name: data.name,
          phone: data.phone || '',
          email: data.email || '',
          addresses: data.addresses || [],
          favorites: data.favorites || [],
          reviews: data.reviews || [],
          accountStatus: data.accountStatus || 'active',
          notes: data.notes || '',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ customers: [customer, ...state.customers] }))
        return customer
      },

      updateCustomer: (id, updates) =>
        set((state) => ({
          customers: state.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        })),

      deleteCustomer: (id) =>
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
        })),

      addAddress: (customerId, address) =>
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId ? { ...c, addresses: [...(c.addresses || []), { id: 'ADDR-' + Date.now().toString(36).toUpperCase(), ...address }] } : c
          ),
        })),

      addReview: (customerId, review) =>
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId ? { ...c, reviews: [...(c.reviews || []), { id: 'REV-' + Date.now().toString(36).toUpperCase(), date: new Date().toISOString().split('T')[0], ...review }] } : c
          ),
        })),

      getEnrichedCustomers: () => {
        const customers = get().customers
        const orders = useSalesStore.getState().orders

        return customers.map((c) => {
          const customerOrders = orders.filter(
            (o) => o.customerName?.toLowerCase() === c.name.toLowerCase()
          )
          const totalOrders = customerOrders.length
          const totalSpent = customerOrders.reduce((s, o) => s + o.total, 0)
          const lastOrder = customerOrders.length > 0
            ? customerOrders.sort((a, b) => new Date(b.date) - new Date(a.date))[0].date
            : null
          const favoriteItems = c.favorites || []

          return {
            ...c,
            totalOrders,
            totalSpent,
            lastOrder,
            favoriteItems,
          }
        })
      },

      getStats: () => {
        const enriched = get().getEnrichedCustomers()
        const active = enriched.filter((c) => c.accountStatus === 'active')
        const totalCustomers = enriched.length
        const totalRevenue = enriched.reduce((s, c) => s + c.totalSpent, 0)
        const totalOrders = enriched.reduce((s, c) => s + c.totalOrders, 0)
        const avgSpent = totalCustomers > 0 ? Math.round(totalRevenue / totalCustomers) : 0
        const withOrders = enriched.filter((c) => c.totalOrders > 0).length

        return {
          totalCustomers,
          activeCustomers: active.length,
          totalRevenue,
          totalOrders,
          avgSpent,
          withOrders,
        }
      },
    }),
    { name: 'agri-customers' }
  )
)

export const accountStatuses = [
  { value: 'active', label: 'Active', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'inactive', label: 'Inactive', color: 'text-gray-500', bg: 'bg-gray-100' },
  { value: 'blocked', label: 'Blocked', color: 'text-red-600', bg: 'bg-red-100' },
]

export const sampleCustomers = [
  { name: 'Chioma Okafor', phone: '+234 802 345 6789', email: 'chioma.o@email.com' },
  { name: 'Emeka Nnamdi', phone: '+234 803 456 7890', email: 'emeka.n@email.com' },
  { name: 'Aisha Bello', phone: '+234 805 678 9012', email: 'aisha.b@email.com' },
  { name: 'Tunde Adebayo', phone: '+234 806 789 0123', email: 'tunde.a@email.com' },
  { name: 'Funke Akintola', phone: '+234 807 890 1234', email: 'funke.a@email.com' },
  { name: 'Musa Ibrahim', phone: '+234 808 901 2345', email: 'musa.i@email.com' },
  { name: 'Ngozi Eze', phone: '+234 809 012 3456', email: 'ngozi.e@email.com' },
  { name: 'Segun Alabi', phone: '+234 810 123 4567', email: 'segun.a@email.com' },
]
