import { COLLECTIONS, create, read, update, list } from '../lib/db'

/*
  INVENTORY SCHEMA — inventory/{itemId}
  {
    productId: "product123",
    productName: "Fish Feed (25kg)",
    quantity: 50,
    unit: "bag",
    location: "Feed Store",
    minimumStock: 10,
    batch: "FF-2026-03",
    expiryDate: "2026-12-31",
    notes: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
*/

export async function createInventoryItem(data) {
  return create(COLLECTIONS.INVENTORY, data)
}

export async function getInventoryItem(id) {
  return read(COLLECTIONS.INVENTORY, id)
}

export async function updateInventoryItem(id, data) {
  return update(COLLECTIONS.INVENTORY, id, data)
}

export async function getAllInventory() {
  return list(COLLECTIONS.INVENTORY)
}

export async function getLowStock() {
  const all = await getAllInventory()
  return all.filter((i) => i.quantity <= i.minimumStock)
}

export async function getExpiringItems(days = 30) {
  const all = await getAllInventory()
  const now = Date.now()
  const deadline = now + days * 86400000
  return all.filter((i) => i.expiryDate && new Date(i.expiryDate).getTime() <= deadline)
}
