import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const generateId = () => {
  const num = String(Date.now() % 100000).padStart(5, '0')
  return `POND-${num}`
}

export const useFishStore = create(
  persist(
    (set, get) => ({
      ponds: [],

      addPond: (data) => {
        const pond = {
          pondId: generateId(),
          name: data.name || '',
          initialStock: Number(data.initialStock),
          estimatedCurrentStock: Number(data.initialStock),
          mortality: 0,
          soldQuantity: 0,
          averageWeight: Number(data.averageWeight) || 0,
          pricePerKg: Number(data.pricePerKg) || 0,
          harvestStatus: data.harvestStatus || 'Growing',
          notes: data.notes || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((s) => ({ ponds: [pond, ...s.ponds] }))
      },

      recordHarvest: (pondId, quantity, avgWeight) => {
        set((s) => ({
          ponds: s.ponds.map((p) =>
            p.pondId === pondId
              ? {
                  ...p,
                  soldQuantity: p.soldQuantity + Number(quantity),
                  estimatedCurrentStock: Math.max(0, p.estimatedCurrentStock - Number(quantity)),
                  averageWeight: avgWeight ? Number(avgWeight) : p.averageWeight,
                  harvestStatus: p.estimatedCurrentStock - Number(quantity) <= 0 ? 'Depleted' : p.harvestStatus,
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },

      recordMortality: (pondId, quantity) => {
        set((s) => ({
          ponds: s.ponds.map((p) =>
            p.pondId === pondId
              ? {
                  ...p,
                  mortality: p.mortality + Number(quantity),
                  estimatedCurrentStock: Math.max(0, p.estimatedCurrentStock - Number(quantity)),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },

      restockPond: (pondId, quantity) => {
        set((s) => ({
          ponds: s.ponds.map((p) =>
            p.pondId === pondId
              ? {
                  ...p,
                  initialStock: p.initialStock + Number(quantity),
                  estimatedCurrentStock: p.estimatedCurrentStock + Number(quantity),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },

      updatePond: (pondId, data) => {
        set((s) => ({
          ponds: s.ponds.map((p) =>
            p.pondId === pondId
              ? { ...p, ...data, updatedAt: new Date().toISOString() }
              : p
          ),
        }))
      },

      deletePond: (pondId) => {
        set((s) => ({ ponds: s.ponds.filter((p) => p.pondId !== pondId) }))
      },

      getStats: () => {
        const ponds = get().ponds
        const growing = ponds.filter((p) => p.harvestStatus === 'Growing')
        return {
          total: ponds.length,
          growing: growing.length,
          totalFish: growing.reduce((s, p) => s + p.estimatedCurrentStock, 0),
          totalSold: ponds.reduce((s, p) => s + p.soldQuantity, 0),
          totalMortality: ponds.reduce((s, p) => s + p.mortality, 0),
        }
      },
    }),
    { name: 'agri-fish-ponds' }
  )
)
