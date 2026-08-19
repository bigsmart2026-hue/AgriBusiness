import { create } from 'zustand'
import { Syringe, Pill, HeartPulse, HeartHandshake, Microscope, ClipboardCheck } from 'lucide-react'
import { persist } from 'zustand/middleware'
import { useLivestockStore } from './livestockStore'

export const useHealthStore = create(
  persist(
    (set, get) => ({
      records: [],

      addRecord: (data) => {
        const record = {
          id: 'HR-' + Date.now().toString(36).toUpperCase(),
          batchId: data.batchId,
          batchRef: data.batchRef,
          species: data.species,
          type: data.type,
          disease: data.disease || '',
          symptoms: data.symptoms || '',
          treatment: data.treatment || '',
          medication: data.medication || '',
          dateAdministered: data.dateAdministered || new Date().toISOString().split('T')[0],
          nextVaccination: data.nextVaccination || '',
          veterinarian: data.veterinarian || '',
          notes: data.notes || '',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ records: [record, ...state.records] }))
        return record
      },

      updateRecord: (id, updates) =>
        set((state) => ({
          records: state.records.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        })),

      deleteRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),

      getRecordsForBatch: (batchId) =>
        get().records.filter((r) => r.batchId === batchId),

      getUpcomingVaccinations: (daysAhead = 7) => {
        const now = new Date()
        const activeBatches = useLivestockStore.getState().batches.filter((b) => b.status === 'active')
        const activeBatchIds = new Set(activeBatches.map((b) => b.id))

        const reminders = []
        const batchLatestVax = {}

        for (const r of get().records) {
          if (r.type === 'vaccination' && r.nextVaccination && activeBatchIds.has(r.batchId)) {
            const key = r.batchId
            if (!batchLatestVax[key] || new Date(r.dateAdministered) > new Date(batchLatestVax[key].dateAdministered)) {
              batchLatestVax[key] = r
            }
          }
        }

        for (const [batchId, record] of Object.entries(batchLatestVax)) {
          const next = new Date(record.nextVaccination)
          const diff = Math.ceil((next - now) / (1000 * 60 * 60 * 24))
          if (diff <= daysAhead) {
            const batch = activeBatches.find((b) => b.id === batchId)
            reminders.push({
              batchId,
              batchRef: batch?.batchRef || record.batchRef,
              species: batch?.species || record.species,
              disease: record.disease,
              nextDate: record.nextVaccination,
              daysUntilDue: diff,
              status: diff <= 0 ? 'overdue' : diff <= 1 ? 'due-today' : 'upcoming',
            })
          }
        }

        const batchesWithoutVax = activeBatches.filter(
          (b) => !Object.keys(batchLatestVax).includes(b.id)
        )
        for (const b of batchesWithoutVax) {
          reminders.push({
            batchId: b.id,
            batchRef: b.batchRef,
            species: b.species,
            disease: 'General',
            nextDate: null,
            daysUntilDue: null,
            status: 'not-scheduled',
          })
        }

        reminders.sort((a, b) => {
          if (a.status === 'overdue' && b.status !== 'overdue') return -1
          if (a.status !== 'overdue' && b.status === 'overdue') return 1
          return (a.daysUntilDue ?? 999) - (b.daysUntilDue ?? 999)
        })

        return reminders
      },

      getStats: () => {
        const records = get().records
        const activeBatches = useLivestockStore.getState().batches.filter((b) => b.status === 'active')
        const vaccinations = records.filter((r) => r.type === 'vaccination')
        const treatments = records.filter((r) => r.type === 'treatment')
        const checkups = records.filter((r) => r.type === 'checkup')
        const uniqueBatches = new Set(records.map((r) => r.batchId)).size
        return {
          totalRecords: records.length,
          vaccinations: vaccinations.length,
          treatments: treatments.length,
          checkups: checkups.length,
          batchesTracked: uniqueBatches,
          activeBatches: activeBatches.length,
          recordsThisMonth: records.filter(
            (r) => new Date(r.dateAdministered).getMonth() === new Date().getMonth()
          ).length,
        }
      },
    }),
    { name: 'agri-health' }
  )
)

export const recordTypes = [
  { value: 'vaccination', label: 'Vaccination', icon: Syringe, color: 'text-blue-600', bg: 'bg-blue-100' },
  { value: 'treatment', label: 'Treatment', icon: Pill, color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'checkup', label: 'Check-up', icon: HeartPulse, color: 'text-purple-600', bg: 'bg-purple-100' },
  { value: 'injury', label: 'Injury', icon: HeartHandshake, color: 'text-orange-600', bg: 'bg-orange-100' },
  { value: 'surgery', label: 'Surgery', icon: Microscope, color: 'text-red-600', bg: 'bg-red-100' },
  { value: 'other', label: 'Other', icon: ClipboardCheck, color: 'text-gray-600', bg: 'bg-gray-100' },
]

export const commonDiseases = {
  poultry: [
    'Newcastle Disease', 'Gumboro (IBD)', 'Fowl Pox', 'Avian Influenza',
    'Coccidiosis', 'Fowl Typhoid', 'Marek\'s Disease', 'Egg Drop Syndrome',
    'Infectious Bronchitis', 'Salmonellosis',
  ],
  turkey: [
    'Blackhead (Histomoniasis)', 'Turkey Coryza', 'Newcastle Disease',
    'Fowl Pox', 'Erysipelas', 'Mycoplasmosis',
  ],
  catfish: [
    'Columnaris', 'Saprolegnia (Fungal)', 'Aeromonas', 'Ich (White Spot)',
    'Gill Rot', 'Dropsy', 'Bacterial Septicemia',
  ],
  general: [
    'Diarrhea', 'Respiratory Infection', 'Parasites (Internal)',
    'Parasites (External)', 'Wounds/Injuries', 'Bloat', 'Fever',
    'Loss of Appetite', 'Lameness', 'Eye Infection',
  ],
}

export const getDiseasesForSpecies = (species) => {
  if (['broiler', 'layer', 'cockerel', 'duck', 'goose', 'quail'].includes(species)) return commonDiseases.poultry
  if (species === 'turkey') return commonDiseases.turkey
  if (species === 'catfish') return commonDiseases.catfish
  return commonDiseases.general
}

export const commonMedications = [
  'Antibiotic (Broad Spectrum)', 'Antibiotic (Respiratory)', 'Anticoccidial',
  'Dewormer (Fenbendazole)', 'Dewormer (Ivermectin)', 'Multivitamin Supplement',
  'Electrolyte Solution', 'Probiotic', 'Anti-inflammatory', 'Pain Relief',
  'Vaccine (Live)', 'Vaccine (Killed)', 'Antifungal', 'Antiparasitic',
  'Wound Spray/Ointment', 'Disinfectant',
]
