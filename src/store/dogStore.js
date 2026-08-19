import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const generateId = () => {
  const num = String(Date.now() % 100000).padStart(5, '0')
  return `DOG-${num}`
}

export const useDogStore = create(
  persist(
    (set, get) => ({
      dogs: [],

      addDog: (data) => {
        const dog = {
          dogId: generateId(),
          name: data.name || '',
          breed: data.breed || '',
          gender: data.gender || 'Male',
          dateOfBirth: data.dateOfBirth || '',
          age: data.age || '',
          healthStatus: data.healthStatus || 'Healthy',
          vaccinationStatus: data.vaccinationStatus || 'Up to Date',
          price: Number(data.price) || 0,
          status: 'Available',
          notes: data.notes || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((s) => ({ dogs: [dog, ...s.dogs] }))
      },

      updateStatus: (dogId, status) => {
        set((s) => ({
          dogs: s.dogs.map((d) =>
            d.dogId === dogId
              ? { ...d, status, updatedAt: new Date().toISOString() }
              : d
          ),
        }))
      },

      updateDog: (dogId, data) => {
        set((s) => ({
          dogs: s.dogs.map((d) =>
            d.dogId === dogId
              ? { ...d, ...data, updatedAt: new Date().toISOString() }
              : d
          ),
        }))
      },

      deleteDog: (dogId) => {
        set((s) => ({ dogs: s.dogs.filter((d) => d.dogId !== dogId) }))
      },

      getStats: () => {
        const dogs = get().dogs
        return {
          total: dogs.length,
          available: dogs.filter((d) => d.status === 'Available').length,
          reserved: dogs.filter((d) => d.status === 'Reserved').length,
          sold: dogs.filter((d) => d.status === 'Sold').length,
        }
      },
    }),
    { name: 'agri-dogs' }
  )
)
