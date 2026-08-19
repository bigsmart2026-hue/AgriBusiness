import { COLLECTIONS, create, read, update, list } from '../lib/db'

/*
  FISH POND SCHEMA — fishPonds/{pondId}
  {
    name: "Pond A",
    location: "Section 1",
    capacity: 3000,
    fishSpecies: "catfish",
    initialStock: 2000,
    currentEstimatedStock: 1850,
    dateStocked: "2026-02-01",
    waterStatus: "good",          // good | fair | poor | critical
    status: "active",             // active | draining | dormant | harvesting
    averageWeight: 700,           // grams
    feedUsed: 250,                // kg total
    expectedHarvest: "2026-08-01",
    notes: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }

  FISH OPERATION SCHEMA — fishOperations/{opId}
  {
    pondId: "pond123",
    type: "feeding",              // stocking | feeding | mortality | water-change | harvest | sale
    quantity: 25,                 // kg for feeding, count for others
    date: "2026-03-15",
    details: "Morning feeding with Skretting 3mm",
    weight: 700,                  // avg weight in grams
    cost: 15000,
    waterStatus: "",
    createdAt: Timestamp
  }
*/

export async function createPond(data) {
  return create(COLLECTIONS.FISH_PONDS, data)
}

export async function getPond(id) {
  return read(COLLECTIONS.FISH_PONDS, id)
}

export async function updatePond(id, data) {
  return update(COLLECTIONS.FISH_PONDS, id, data)
}

export async function getAllPonds() {
  return list(COLLECTIONS.FISH_PONDS, { orderBy: { field: 'createdAt', dir: 'desc' } })
}

export async function getActivePonds() {
  return list(COLLECTIONS.FISH_PONDS, { where: [['status', '==', 'active']] })
}

export async function createFishOperation(data) {
  return create(COLLECTIONS.FISH_OPERATIONS, data)
}

export async function getOperationsForPond(pondId) {
  return list(COLLECTIONS.FISH_OPERATIONS, { where: [['pondId', '==', pondId]] })
}
