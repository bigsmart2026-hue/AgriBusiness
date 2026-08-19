import { create } from 'zustand'
import { Sprout, Sparkles, Syringe, Pill, Droplets, Flower2, Boxes, Wrench } from 'lucide-react'
import { persist } from 'zustand/middleware'

export const useFarmOpsStore = create(
  persist(
    (set, get) => ({
      logs: [],

      addLog: (data) => {
        const log = {
          id: 'FOP-' + Date.now().toString(36).toUpperCase(),
          date: data.date || new Date().toISOString().split('T')[0],
          activity: data.activity,
          category: data.category,
          location: data.location || '',
          staffMember: data.staffMember || '',
          description: data.description || '',
          cost: Number(data.cost) || 0,
          attachments: data.attachments || [],
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ logs: [log, ...state.logs] }))
      },

      updateLog: (id, updates) =>
        set((state) => ({
          logs: state.logs.map((l) => (l.id === id ? { ...l, ...updates } : l)),
        })),

      deleteLog: (id) =>
        set((state) => ({
          logs: state.logs.filter((l) => l.id !== id),
        })),

      getStats: () => {
        const logs = get().logs
        const now = new Date()
        const thisMonth = logs.filter(
          (l) => new Date(l.date).getMonth() === now.getMonth() && new Date(l.date).getFullYear() === now.getFullYear()
        )
        const thisWeek = logs.filter((l) => {
          const d = new Date(l.date)
          const weekStart = new Date(now)
          weekStart.setDate(now.getDate() - now.getDay())
          return d >= weekStart && d <= now
        })
        const totalCost = logs.reduce((s, l) => s + l.cost, 0)
        const monthCost = thisMonth.reduce((s, l) => s + l.cost, 0)
        const categoryBreakdown = {}
        for (const c of categories) categoryBreakdown[c.value] = 0
        for (const l of logs) {
          categoryBreakdown[l.category] = (categoryBreakdown[l.category] || 0) + 1
        }
        return {
          totalLogs: logs.length,
          thisMonth: thisMonth.length,
          thisWeek: thisWeek.length,
          totalCost,
          monthCost,
          categoryBreakdown,
        }
      },
    }),
    { name: 'agri-farmops' }
  )
)

export const categories = [
  { value: 'feeding', label: 'Feeding', icon: Sprout, color: 'text-amber-600', bg: 'bg-amber-100' },
  { value: 'cleaning', label: 'Cleaning', icon: Sparkles, color: 'text-cyan-600', bg: 'bg-cyan-100' },
  { value: 'vaccination', label: 'Vaccination', icon: Syringe, color: 'text-blue-600', bg: 'bg-blue-100' },
  { value: 'medication', label: 'Medication', icon: Pill, color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'watering', label: 'Watering', icon: Droplets, color: 'text-sky-600', bg: 'bg-sky-100' },
  { value: 'harvesting', label: 'Harvesting', icon: Flower2, color: 'text-lime-600', bg: 'bg-lime-100' },
  { value: 'stocking', label: 'Stocking', icon: Boxes, color: 'text-purple-600', bg: 'bg-purple-100' },
  { value: 'maintenance', label: 'Maintenance', icon: Wrench, color: 'text-orange-600', bg: 'bg-orange-100' },
]

export const activitySuggestions = {
  feeding: ['Morning feed', 'Evening feed', 'Supplemental feeding', 'Feed mixing', 'Feed inventory check'],
  cleaning: ['Pen cleaning', 'Pond cleaning', 'Equipment wash', 'Disinfection', 'Manure removal'],
  vaccination: ['Newcastle vaccine', 'Gumboro vaccine', 'Fowl pox vaccine', 'Booster dose', 'Deworming'],
  medication: ['Antibiotic treatment', 'Anticoccidial', 'Vitamin supplement', 'Electrolyte solution', 'Probiotic administration'],
  watering: ['Fill drinkers', 'Pond water change', 'Water quality test', 'Pipe repair', 'Drainer cleaning'],
  harvesting: ['Egg collection', 'Poultry harvesting', 'Fish harvesting', 'Crop harvest', 'Packing'],
  stocking: ['Receive fingerlings', 'Receive chicks', 'Move to grow-out', 'Stock counting', 'Batch transfer'],
  maintenance: ['Equipment repair', 'Fence repair', 'Generator service', 'Structure repair', 'Vehicle maintenance'],
}

export const locations = [
  'Pen A', 'Pen B', 'Pen C', 'Pen D',
  'Pond 1', 'Pond 2', 'Pond 3', 'Pond 4',
  'Hatchery', 'Brooder House', 'Grow-out House',
  'Feed Store', 'Cold Room', 'Packing Area',
  'Quarantine', 'Main Barn', 'Field 1', 'Field 2',
  'Workshop', 'General',
]
