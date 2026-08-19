import { create } from 'zustand'
import { ShoppingCart, Boxes, Ban, Banknote, User, Truck, Syringe, TriangleAlert, Bell } from 'lucide-react'
import { persist } from 'zustand/middleware'

export const notificationTypes = [
  { value: 'new-order', label: 'New Order', icon: ShoppingCart, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { value: 'low-inventory', label: 'Low Inventory', icon: Boxes, color: 'text-amber-600', bg: 'bg-amber-100' },
  { value: 'out-of-stock', label: 'Out of Stock', icon: Ban, color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'payment-received', label: 'Payment Received', icon: Banknote, color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'new-customer', label: 'New Customer', icon: User, color: 'text-blue-600', bg: 'bg-blue-100' },
  { value: 'delivery-update', label: 'Delivery Update', icon: Truck, color: 'text-orange-600', bg: 'bg-orange-100' },
  { value: 'vaccination-due', label: 'Vaccination Due', icon: Syringe, color: 'text-purple-600', bg: 'bg-purple-100' },
  { value: 'mortality', label: 'Mortality Recorded', icon: TriangleAlert, color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'system', label: 'System', icon: Bell, color: 'text-gray-600', bg: 'bg-gray-100' },
]

export const useNotificationStore = create(
  persist(
    (set, get) => ({
      notifications: [],

      addNotification: (data) => {
        const notification = {
          id: 'NOTIF-' + Date.now().toString(36).toUpperCase(),
          type: data.type || 'system',
          title: data.title,
          message: data.message || '',
          link: data.link || '',
          read: false,
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          notifications: [notification, ...state.notifications],
        }))
        return notification
      },

      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),

      deleteNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),

      clearAll: () => set({ notifications: [] }),

      getUnreadCount: () => get().notifications.filter((n) => !n.read).length,

      getUnread: () => get().notifications.filter((n) => !n.read),

      getStats: () => {
        const notifications = get().notifications
        const unread = notifications.filter((n) => !n.read).length
        const typeBreakdown = {}
        for (const nt of notificationTypes) {
          typeBreakdown[nt.value] = notifications.filter((n) => n.type === nt.value).length
        }
        return { total: notifications.length, unread, typeBreakdown }
      },
    }),
    { name: 'agri-notifications' }
  )
)
