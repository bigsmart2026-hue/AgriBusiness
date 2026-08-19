import { create } from 'zustand'
import { FilePen, User, Boxes, Truck, CircleCheck, CircleX, Ban } from 'lucide-react'
import { persist } from 'zustand/middleware'

export const deliveryStatuses = [
  { value: 'pending', label: 'Pending', icon: FilePen, color: 'text-gray-600', bg: 'bg-gray-100' },
  { value: 'assigned', label: 'Assigned', icon: User, color: 'text-blue-600', bg: 'bg-blue-100' },
  { value: 'picked-up', label: 'Picked Up', icon: Boxes, color: 'text-purple-600', bg: 'bg-purple-100' },
  { value: 'out-for-delivery', label: 'Out for Delivery', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-100' },
  { value: 'delivered', label: 'Delivered', icon: CircleCheck, color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'failed', label: 'Failed', icon: CircleX, color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'cancelled', label: 'Cancelled', icon: Ban, color: 'text-gray-500', bg: 'bg-gray-200' },
]

export const useDeliveryStore = create(
  persist(
    (set, get) => ({
      deliveries: [],

      addDelivery: (data) => {
        const delivery = {
          id: 'DEL-' + Date.now().toString(36).toUpperCase(),
          orderRef: data.orderRef || '',
          customerName: data.customerName || '',
          customerAddress: data.customerAddress || '',
          customerPhone: data.customerPhone || '',
          deliveryFee: Number(data.deliveryFee) || 0,
          assignedDriver: data.assignedDriver || '',
          status: data.status || 'pending',
          scheduledDate: data.scheduledDate || new Date().toISOString().split('T')[0],
          deliveredDate: data.deliveredDate || '',
          notes: data.notes || '',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ deliveries: [delivery, ...state.deliveries] }))
      },

      updateDelivery: (id, updates) =>
        set((state) => ({
          deliveries: state.deliveries.map((d) => (d.id === id ? { ...d, ...updates } : d)),
        })),

      deleteDelivery: (id) =>
        set((state) => ({
          deliveries: state.deliveries.filter((d) => d.id !== id),
        })),

      advanceStatus: (id) => {
        const order = ['pending', 'assigned', 'picked-up', 'out-for-delivery', 'delivered']
        const delivery = get().deliveries.find((d) => d.id === id)
        if (!delivery) return
        const idx = order.indexOf(delivery.status)
        if (idx === -1 || idx >= order.length - 1) return
        const newStatus = order[idx + 1]
        const updates = { status: newStatus }
        if (newStatus === 'delivered') updates.deliveredDate = new Date().toISOString().split('T')[0]
        set((state) => ({
          deliveries: state.deliveries.map((d) => (d.id === id ? { ...d, ...updates } : d)),
        }))
      },

      getStats: () => {
        const deliveries = get().deliveries
        const now = new Date()
        const today = now.toISOString().split('T')[0]

        const stats = { total: deliveries.length }
        for (const s of deliveryStatuses) {
          stats[s.value] = deliveries.filter((d) => d.status === s.value).length
        }

        stats.todayScheduled = deliveries.filter((d) => d.scheduledDate === today).length
        stats.todayDelivered = deliveries.filter((d) => d.deliveredDate === today).length
        stats.totalFees = deliveries.filter((d) => d.status === 'delivered').reduce((s, d) => s + d.deliveryFee, 0)
        stats.pendingFees = deliveries.filter((d) => d.status !== 'delivered' && d.status !== 'cancelled' && d.status !== 'failed').reduce((s, d) => s + d.deliveryFee, 0)
        stats.activeDeliveries = deliveries.filter((d) => !['delivered', 'failed', 'cancelled'].includes(d.status)).length

        const driverStats = {}
        for (const d of deliveries) {
          if (d.assignedDriver) {
            if (!driverStats[d.assignedDriver]) driverStats[d.assignedDriver] = { total: 0, delivered: 0, pending: 0 }
            driverStats[d.assignedDriver].total++
            if (d.status === 'delivered') driverStats[d.assignedDriver].delivered++
            else if (!['delivered', 'failed', 'cancelled'].includes(d.status)) driverStats[d.assignedDriver].pending++
          }
        }
        stats.driverStats = Object.entries(driverStats).sort((a, b) => b[1].total - a[1].total)

        return stats
      },
    }),
    { name: 'agri-deliveries' }
  )
)

export const driverNames = [
  'Chidi Okonkwo', 'Musa Bello', 'Tunde Adebayo', 'Emeka Nnamdi',
  'Bisi Ogun', 'Kofi Mensah', 'Segun Alabi', 'Ibrahim Danjuma',
]
