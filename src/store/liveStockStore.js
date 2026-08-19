import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const defaultStaff = 'Farm Manager'

const computeAge = (dateHatched, dateAcquired) => {
  const from = dateHatched || dateAcquired
  if (!from) return ''
  const diff = Date.now() - new Date(from).getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days < 1) return '0 days'
  if (days < 7) return `${days} day${days > 1 ? 's' : ''}`
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''}`
  if (days < 365) return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''}`
  return `${Math.floor(days / 365)} year${Math.floor(days / 365) > 1 ? 's' : ''}`
}

export const useLivestockStore = create(
  persist(
    (set, get) => ({
      batches: [],
      movements: [],

      createBatch: (data) => {
        const batch = {
          id: 'LS-' + Date.now().toString(36).toUpperCase(),
          batchRef: data.batchRef,
          species: data.species,
          breed: data.breed || '',
          gender: data.gender || 'mixed',
          initialStock: Number(data.initialStock),
          dateAcquired: data.dateAcquired || new Date().toISOString().split('T')[0],
          dateHatched: data.dateHatched || '',
          location: data.location || '',
          healthStatus: data.healthStatus || 'good',
          feedingStatus: data.feedingStatus || 'on-feed',
          vaccinationStatus: data.vaccinationStatus || 'up-to-date',
          notes: data.notes || '',
          status: 'active',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          batches: [...state.batches, batch],
          movements: [
            {
              id: 'MOV-' + Date.now().toString(36).toUpperCase(),
              batchId: batch.id,
              type: 'initial',
              quantity: Number(data.initialStock),
              reason: 'Initial stock',
              recordedBy: defaultStaff,
              date: batch.dateAcquired,
              timestamp: new Date().toISOString(),
            },
            ...state.movements,
          ],
        }))
      },

      updateBatch: (batchId, updates) => {
        set((state) => ({
          batches: state.batches.map((b) =>
            b.id === batchId ? { ...b, ...updates } : b
          ),
        }))
      },

      recordMovement: (batchId, data) => {
        const batch = get().batches.find((b) => b.id === batchId)
        if (!batch) return
        const movement = {
          id: 'MOV-' + Date.now().toString(36).toUpperCase(),
          batchId,
          type: data.type,
          quantity: Number(data.quantity),
          reason: data.reason,
          recordedBy: data.recordedBy || defaultStaff,
          date: data.date || new Date().toISOString().split('T')[0],
          notes: data.notes || '',
          timestamp: new Date().toISOString(),
        }
        set((state) => ({ movements: [movement, ...state.movements] }))
      },

      getBatchStats: (batchId) => {
        const batch = get().batches.find((b) => b.id === batchId)
        if (!batch) return null
        const batchMovements = get().movements.filter((m) => m.batchId === batchId)
        const initial = batch.initialStock
        const added = batchMovements.filter((m) => m.type === 'stock_added').reduce((s, m) => s + m.quantity, 0)
        const sold = batchMovements.filter((m) => m.type === 'sold').reduce((s, m) => s + m.quantity, 0)
        const mortality = batchMovements.filter((m) => m.type === 'mortality').reduce((s, m) => s + m.quantity, 0)
        const adjustments = batchMovements.filter((m) => m.type === 'adjustment').reduce((s, m) => s + m.quantity, 0)
        const current = initial + added - sold - mortality - adjustments
        const mortalityRate = initial > 0 ? Math.round((mortality / (initial + added)) * 100) : 0
        const age = computeAge(batch.dateHatched, batch.dateAcquired)
        return { initial, added, sold, mortality, adjustments, current, mortalityRate, age }
      },

      getAllStats: () => {
        const active = get().batches.filter((b) => b.status === 'active')
        let totalCurrent = 0, totalMortality = 0, totalInitial = 0
        const speciesCount = {}
        for (const b of active) {
          const s = get().getBatchStats(b.id)
          if (s) {
            totalInitial += s.initial
            totalCurrent += s.current
            totalMortality += s.mortality
            speciesCount[b.species] = (speciesCount[b.species] || 0) + s.current
          }
        }
        const totalMortalityRate = totalInitial > 0 ? Math.round((totalMortality / totalInitial) * 100) : 0
        return {
          activeBatches: active.length,
          totalAnimals: totalCurrent,
          totalInitial,
          totalMortality,
          mortalityRate: totalMortalityRate,
          speciesBreakdown: speciesCount,
        }
      },

      closeBatch: (batchId) =>
        set((state) => ({
          batches: state.batches.map((b) => b.id === batchId ? { ...b, status: 'closed' } : b),
        })),

      deleteBatch: (batchId) =>
        set((state) => ({
          batches: state.batches.filter((b) => b.id !== batchId),
          movements: state.movements.filter((m) => m.batchId !== batchId),
        })),
    }),
    { name: 'agri-livestock' }
  )
)

export const speciesOptions = [
  { value: 'broiler', label: 'Broiler Chicken', group: 'Poultry' },
  { value: 'layer', label: 'Layer Chicken', group: 'Poultry' },
  { value: 'cockerel', label: 'Cockerel', group: 'Poultry' },
  { value: 'turkey', label: 'Turkey', group: 'Turkeys' },
  { value: 'duck', label: 'Duck', group: 'Poultry' },
  { value: 'goose', label: 'Goose', group: 'Poultry' },
  { value: 'quail', label: 'Quail', group: 'Poultry' },
  { value: 'catfish', label: 'Catfish', group: 'Other' },
  { value: 'goat', label: 'Goat', group: 'Other' },
  { value: 'sheep', label: 'Sheep', group: 'Other' },
  { value: 'pig', label: 'Pig', group: 'Other' },
  { value: 'rabbit', label: 'Rabbit', group: 'Other' },
  { value: 'dog', label: 'Dog', group: 'Dogs' },
  { value: 'horse', label: 'Horse', group: 'Other' },
  { value: 'other', label: 'Other', group: 'Other' },
]

export const getSpeciesGroup = (value) => speciesOptions.find((s) => s.value === value)?.group || 'Other'

export const movementTypes = [
  { value: 'stock_added', label: 'Stock Added', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'sold', label: 'Sold', color: 'text-blue-600', bg: 'bg-blue-100' },
  { value: 'mortality', label: 'Mortality', color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'adjustment', label: 'Adjustment', color: 'text-orange-600', bg: 'bg-orange-100' },
]

export const healthOptions = [
  { value: 'good', label: 'Good', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'fair', label: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { value: 'poor', label: 'Poor', color: 'text-orange-600', bg: 'bg-orange-100' },
  { value: 'critical', label: 'Critical', color: 'text-red-600', bg: 'bg-red-100' },
]

export const feedingOptions = [
  { value: 'on-feed', label: 'On Feed', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'off-feed', label: 'Off Feed', color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'supplemental', label: 'Supplemental', color: 'text-blue-600', bg: 'bg-blue-100' },
]

export const vaccinationOptions = [
  { value: 'up-to-date', label: 'Up to Date', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'due', label: 'Due', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { value: 'overdue', label: 'Overdue', color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'not-started', label: 'Not Started', color: 'text-gray-500', bg: 'bg-gray-100' },
]

export const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'mixed', label: 'Mixed' },
]
