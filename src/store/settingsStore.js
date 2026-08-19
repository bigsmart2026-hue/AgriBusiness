import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const defaultSettings = {
  farmName: 'AgriBridge Hub',
  farmEmail: 'hello@agribridgehub.com',
  farmPhone: '+234 800 000 0000',
  farmAddress: 'Km 12, Farm Road, Ibadan, Oyo State',
  deliveryFee: 1500,
  freeDeliveryThreshold: 10000,
  deliveryDays: 3,
  discountCodes: [
    { code: 'FARM10', type: 'percent', value: 10, active: true },
    { code: 'FRESH20', type: 'percent', value: 20, active: true },
    { code: 'FREEDEL', type: 'free-delivery', value: 0, active: true },
  ],
  storeOpen: true,
}

export const useSettingsStore = create(
  persist(
    (set) => ({
      ...defaultSettings,
      update: (updates) => set(updates),
    }),
    { name: 'agri-settings' }
  )
)