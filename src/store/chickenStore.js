import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const generateId = (prefix) => {
  const num = String(Date.now() % 100000).padStart(5, '0')
  return `${prefix}-${num}`
}

export const useChickenStore = create(
  persist(
    (set, get) => ({
      batches: [],

      addBatch: (data) => {
        const batch = {
          batchId: generateId('CHK'),
          breed: data.breed,
          initialQuantity: Number(data.initialQuantity),
          currentQuantity: Number(data.initialQuantity),
          soldQuantity: 0,
          mortality: 0,
          ageInWeeks: Number(data.ageInWeeks) || 0,
          pricePerBird: Number(data.pricePerBird) || 0,
          location: data.location || '',
          healthStatus: data.healthStatus || 'Good',
          status: 'Active',
          notes: data.notes || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((s) => ({ batches: [batch, ...s.batches] }))
      },

      recordSale: (batchId, quantity) => {
        set((s) => ({
          batches: s.batches.map((b) =>
            b.batchId === batchId
              ? {
                  ...b,
                  soldQuantity: b.soldQuantity + Number(quantity),
                  currentQuantity: Math.max(0, b.currentQuantity - Number(quantity)),
                  status: b.currentQuantity - Number(quantity) <= 0 ? 'Depleted' : b.status,
                  updatedAt: new Date().toISOString(),
                }
              : b
          ),
        }))
      },

      recordMortality: (batchId, quantity, _cause) => {
        set((s) => ({
          batches: s.batches.map((b) =>
            b.batchId === batchId
              ? {
                  ...b,
                  mortality: b.mortality + Number(quantity),
                  currentQuantity: Math.max(0, b.currentQuantity - Number(quantity)),
                  updatedAt: new Date().toISOString(),
                }
              : b
          ),
        }))
      },

      updateBatch: (batchId, data) => {
        set((s) => ({
          batches: s.batches.map((b) =>
            b.batchId === batchId
              ? { ...b, ...data, updatedAt: new Date().toISOString() }
              : b
          ),
        }))
      },

      deleteBatch: (batchId) => {
        set((s) => ({ batches: s.batches.filter((b) => b.batchId !== batchId) }))
      },

      getStats: () => {
        const batches = get().batches
        const active = batches.filter((b) => b.status === 'Active')
        return {
          total: batches.length,
          active: active.length,
          totalBirds: active.reduce((s, b) => s + b.currentQuantity, 0),
          totalSold: batches.reduce((s, b) => s + b.soldQuantity, 0),
          totalMortality: batches.reduce((s, b) => s + b.mortality, 0),
        }
      },
    }),
    { name: 'agri-chicken-batches' }
  )
)
