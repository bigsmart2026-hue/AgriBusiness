import { COLLECTIONS, create, read, update, list } from '../lib/db'

/*
  FARM ACTIVITY SCHEMA — farmActivities/{activityId}
  {
    date: "2026-07-21",
    activity: "Morning feed",
    category: "feeding",         // feeding | cleaning | vaccination | medication | watering | harvesting | stocking | maintenance
    location: "Pen A",
    staffMember: "John",
    description: "Fed broilers with starter feed",
    cost: 25000,
    attachments: [],
    createdAt: Timestamp,
    updatedAt: Timestamp
  }

  EXPENSE SCHEMA — expenses/{expenseId}
  {
    category: "animal-feed",
    amount: 25000,
    description: "Broiler starter feed 25kg x 5 bags",
    date: "2026-07-21",
    paymentMethod: "transfer",
    recordedBy: "Farm Manager",
    receiptUrl: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }

  DELIVERY SCHEMA — deliveries/{deliveryId}
  {
    orderRef: "ORD-ABC123",
    customerName: "Chioma O.",
    customerAddress: "123 Farm Road, Abuja",
    customerPhone: "+234 800 0000",
    deliveryFee: 3000,
    assignedDriver: "Chidi Okonkwo",
    status: "pending",           // pending | assigned | picked-up | out-for-delivery | delivered | failed | cancelled
    scheduledDate: "2026-07-22",
    deliveredDate: null,
    notes: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
*/

export async function createActivity(data) {
  return create(COLLECTIONS.FARM_ACTIVITIES, data)
}

export async function getActivity(id) {
  return read(COLLECTIONS.FARM_ACTIVITIES, id)
}

export async function updateActivity(id, data) {
  return update(COLLECTIONS.FARM_ACTIVITIES, id, data)
}

export async function getAllActivities() {
  return list(COLLECTIONS.FARM_ACTIVITIES, { orderBy: { field: 'date', dir: 'desc' } })
}

export async function getActivitiesByCategory(category) {
  return list(COLLECTIONS.FARM_ACTIVITIES, { where: [['category', '==', category]] })
}

export async function createExpense(data) {
  return create(COLLECTIONS.EXPENSES, data)
}

export async function getExpense(id) {
  return read(COLLECTIONS.EXPENSES, id)
}

export async function updateExpense(id, data) {
  return update(COLLECTIONS.EXPENSES, id, data)
}

export async function getAllExpenses() {
  return list(COLLECTIONS.EXPENSES, { orderBy: { field: 'date', dir: 'desc' } })
}

export async function createDelivery(data) {
  return create(COLLECTIONS.DELIVERIES, data)
}

export async function getDelivery(id) {
  return read(COLLECTIONS.DELIVERIES, id)
}

export async function updateDelivery(id, data) {
  return update(COLLECTIONS.DELIVERIES, id, data)
}

export async function getAllDeliveries() {
  return list(COLLECTIONS.DELIVERIES, { orderBy: { field: 'createdAt', dir: 'desc' } })
}

export async function getDeliveriesByStatus(status) {
  return list(COLLECTIONS.DELIVERIES, { where: [['status', '==', status]] })
}

export async function getDeliveriesByDriver(driver) {
  return list(COLLECTIONS.DELIVERIES, { where: [['assignedDriver', '==', driver]] })
}
