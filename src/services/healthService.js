import { COLLECTIONS, create, read, update, list } from '../lib/db'

/*
  HEALTH RECORD SCHEMA — healthRecords/{recordId}
  {
    batchId: "batch123",
    batchRef: "BR-2026-001",
    species: "broiler",
    type: "vaccination",        // vaccination | treatment | checkup | injury | surgery | other
    disease: "Newcastle Disease",
    symptoms: "Respiratory distress, diarrhea",
    treatment: "Antibiotic + multivitamin in water",
    medication: "Antibiotic (Broad Spectrum)",
    dateAdministered: "2026-07-21",
    nextVaccination: "2026-08-21",
    veterinarian: "Dr. Adebayo",
    notes: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }

  VACCINATION SCHEMA — vaccinations/{vaccinationId}
  {
    batchId: "batch123",
    batchRef: "BR-2026-001",
    species: "broiler",
    vaccineName: "Newcastle Vaccine (Live)",
    dateAdministered: "2026-07-21",
    nextDueDate: "2026-08-21",
    veterinarian: "Dr. Adebayo",
    batchNumber: "NV-2026-05",
    notes: "",
    createdAt: Timestamp
  }
*/

export async function createHealthRecord(data) {
  return create(COLLECTIONS.HEALTH_RECORDS, data)
}

export async function getHealthRecord(id) {
  return read(COLLECTIONS.HEALTH_RECORDS, id)
}

export async function updateHealthRecord(id, data) {
  return update(COLLECTIONS.HEALTH_RECORDS, id, data)
}

export async function getAllHealthRecords() {
  return list(COLLECTIONS.HEALTH_RECORDS, { orderBy: { field: 'dateAdministered', dir: 'desc' } })
}

export async function getRecordsForBatch(batchId) {
  return list(COLLECTIONS.HEALTH_RECORDS, { where: [['batchId', '==', batchId]] })
}

export async function getUpcomingVaccinations() {
  const all = await getAllHealthRecords()
  const now = new Date()
  return all.filter((r) => r.nextVaccination && new Date(r.nextVaccination) > now)
}

export async function createVaccination(data) {
  return create(COLLECTIONS.VACCINATIONS, data)
}
