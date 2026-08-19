import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useEggStore = create(
  persist(
    (set, get) => ({
      records: [],
      openingStock: 0,

      setOpeningStock: (value) => {
        set({ openingStock: Number(value) })
      },

      addDailyRecord: (data) => {
        const record = {
          id: Date.now(),
          date: data.date || new Date().toISOString().split('T')[0],
          produced: Number(data.produced),
          sold: Number(data.sold),
          damaged: Number(data.damaged),
          available: Number(data.produced) - Number(data.sold) - Number(data.damaged),
          pricePerCrate: Number(data.pricePerCrate) || 0,
          pricePerTray: Number(data.pricePerTray) || 0,
          notes: data.notes || '',
          recordedAt: new Date().toISOString(),
        }
        set((s) => ({ records: [record, ...s.records] }))
      },

      deleteRecord: (id) => {
        set((s) => ({ records: s.records.filter((r) => r.id !== id) }))
      },

      getTodayRecord: () => {
        const today = new Date().toISOString().split('T')[0]
        return get().records.find((r) => r.date === today)
      },

      getStats: () => {
        const records = get().records
        const opening = get().openingStock
        const today = get().getTodayRecord()

        const totalProduced = records.reduce((s, r) => s + r.produced, 0)
        const totalSold = records.reduce((s, r) => s + r.sold, 0)
        const totalDamaged = records.reduce((s, r) => s + r.damaged, 0)
        const totalAvailable = records.reduce((s, r) => s + r.available, 0)

        return {
          openingStock: opening,
          totalProduced,
          totalSold,
          totalDamaged,
          currentStock: opening + totalAvailable,
          todayProduced: today?.produced || 0,
          todaySold: today?.sold || 0,
          todayDamaged: today?.damaged || 0,
          todayAvailable: today?.available || 0,
        }
      },
    }),
    { name: 'agri-egg-production' }
  )
)
