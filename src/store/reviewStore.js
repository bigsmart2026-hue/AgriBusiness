import { create } from 'zustand'
import { Hourglass, CircleCheck, Eye, Ban } from 'lucide-react'
import { persist } from 'zustand/middleware'

export const reviewStatuses = [
  { value: 'pending', label: 'Pending', icon: Hourglass, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { value: 'approved', label: 'Approved', icon: CircleCheck, color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'hidden', label: 'Hidden', icon: Eye, color: 'text-gray-500', bg: 'bg-gray-100' },
  { value: 'rejected', label: 'Rejected', icon: Ban, color: 'text-red-600', bg: 'bg-red-100' },
]

export const sampleProducts = [
  'Live Chicken (Broiler)', 'Live Chicken (Layer)', 'Turkey (Live)',
  'Catfish (Live)', 'Catfish (Smoked)', 'Eggs (Crate)',
  'Day-Old Chicks', 'Fingerlings', 'Goat (Live)',
  'Sheep (Live)', 'Rabbit (Live)', 'Puppy',
  'Fish Feed (25kg)', 'Poultry Feed (25kg)', 'Organic Veggies (Basket)',
]

export const useReviewStore = create(
  persist(
    (set, get) => ({
      reviews: [],

      addReview: (data) => {
        const review = {
          id: 'REV-' + Date.now().toString(36).toUpperCase(),
          productId: data.productId || '',
          productName: data.productName,
          customerName: data.customerName || 'Anonymous',
          customerEmail: data.customerEmail || '',
          rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
          comment: data.comment || '',
          images: data.images || [],
          date: data.date || new Date().toISOString().split('T')[0],
          status: 'pending',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ reviews: [review, ...state.reviews] }))
      },

      updateReview: (id, updates) =>
        set((state) => ({
          reviews: state.reviews.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        })),

      deleteReview: (id) =>
        set((state) => ({
          reviews: state.reviews.filter((r) => r.id !== id),
        })),

      approveReview: (id) =>
        set((state) => ({
          reviews: state.reviews.map((r) => (r.id === id ? { ...r, status: 'approved' } : r)),
        })),

      hideReview: (id) =>
        set((state) => ({
          reviews: state.reviews.map((r) => (r.id === id ? { ...r, status: 'hidden' } : r)),
        })),

      rejectReview: (id) =>
        set((state) => ({
          reviews: state.reviews.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)),
        })),

      getStats: () => {
        const reviews = get().reviews
        const stats = { total: reviews.length }
        for (const s of reviewStatuses) {
          stats[s.value] = reviews.filter((r) => r.status === s.value).length
        }
        const rated = reviews.filter((r) => r.status === 'approved')
        stats.averageRating = rated.length > 0
          ? (rated.reduce((s, r) => s + r.rating, 0) / rated.length).toFixed(1)
          : '—'
        stats.ratedCount = rated.length

        const productBreakdown = {}
        for (const r of reviews) {
          if (r.status === 'approved') {
            if (!productBreakdown[r.productName]) productBreakdown[r.productName] = { count: 0, total: 0 }
            productBreakdown[r.productName].count++
            productBreakdown[r.productName].total += r.rating
          }
        }
        stats.productRatings = Object.entries(productBreakdown)
          .map(([name, d]) => ({ name, avg: (d.total / d.count).toFixed(1), count: d.count }))
          .sort((a, b) => b.count - a.count)

        return stats
      },
    }),
    { name: 'agri-reviews' }
  )
)
