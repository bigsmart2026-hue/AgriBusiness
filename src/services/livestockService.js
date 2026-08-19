import { COLLECTIONS, create, read, update, list } from '../lib/db'

/*
  LIVESTOCK BATCH SCHEMA — livestockBatches/{batchId}
  {
    batchRef: "BR-2026-001",
    species: "broiler",
    breed: "Ross 308",
    initialStock: 500,
    currentStock: 480,
    dateAcquired: "2026-01-15",
    dateHatched: "",
    location: "Pen A",
    status: "active",         // active | closed
    healthStatus: "good",     // good | fair | poor | critical
    feedingStatus: "on-feed", // on-feed | off-feed | supplemental
    vaccinationStatus: "up-to-date", // up-to-date | due | overdue | not-started
    notes: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }

  LIVESTOCK RECORD SCHEMA — livestockRecords/{recordId}
  {
    batchId: "batch123",
    type: "mortality",        // mortality | sold | stock_added | adjustment
    quantity: 10,
    reason: "Heat stress",
    recordedBy: "Farm Manager",
    date: "2026-03-10",
    notes: "",
    createdAt: Timestamp
  }
*/

export async function createBatch(data) {
  return create(COLLECTIONS.LIVESTOCK_BATCHES, data)
}

export async function getBatch(id) {
  return read(COLLECTIONS.LIVESTOCK_BATCHES, id)
}

export async function updateBatch(id, data) {
  return update(COLLECTIONS.LIVESTOCK_BATCHES, id, data)
}

export async function getAllBatches() {
  return list(COLLECTIONS.LIVESTOCK_BATCHES, { orderBy: { field: 'createdAt', dir: 'desc' } })
}

export async function getActiveBatches() {
  return list(COLLECTIONS.LIVESTOCK_BATCHES, { where: [['status', '==', 'active']] })
}

export async function createRecord(data) {
  return create(COLLECTIONS.LIVESTOCK_RECORDS, data)
}

export async function getRecordsForBatch(batchId) {
  return list(COLLECTIONS.LIVESTOCK_RECORDS, { where: [['batchId', '==', batchId]] })
}
