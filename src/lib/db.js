import { db } from './firebase'
import {
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc,
  addDoc, query, where, orderBy, limit, Timestamp,
} from 'firebase/firestore'

export const COLLECTIONS = {
  USERS: 'users',
  CUSTOMERS: 'customers',
  PRODUCTS: 'products',
  CATEGORIES: 'categories',
  ORDERS: 'orders',
  ORDER_ITEMS: 'orderItems',
  CARTS: 'carts',
  INVENTORY: 'inventory',
  INVENTORY_MOVEMENTS: 'inventoryMovements',
  LIVESTOCK_BATCHES: 'livestockBatches',
  LIVESTOCK_RECORDS: 'livestockRecords',
  HEALTH_RECORDS: 'healthRecords',
  VACCINATIONS: 'vaccinations',
  FISH_PONDS: 'fishPonds',
  FISH_OPERATIONS: 'fishOperations',
  FARM_ACTIVITIES: 'farmActivities',
  SALES: 'sales',
  EXPENSES: 'expenses',
  DELIVERIES: 'deliveries',
  REVIEWS: 'reviews',
  NOTIFICATIONS: 'notifications',
  COUPONS: 'coupons',
  SETTINGS: 'settings',
  AUDIT_LOGS: 'auditLogs',
}

export function col(name) {
  return collection(db, name)
}

export function ref(name, id) {
  return doc(db, name, id)
}

// -- Generic CRUD --

export async function create(name, data) {
  const d = { ...data, createdAt: Timestamp.now(), updatedAt: Timestamp.now() }
  const docRef = await addDoc(col(name), d)
  return { id: docRef.id, ...d }
}

export async function createWithId(name, id, data) {
  const d = { ...data, createdAt: Timestamp.now(), updatedAt: Timestamp.now() }
  await setDoc(ref(name, id), d)
  return { id, ...d }
}

export async function read(name, id) {
  const snap = await getDoc(ref(name, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export async function update(name, id, data) {
  const d = { ...data, updatedAt: Timestamp.now() }
  await updateDoc(ref(name, id), d)
  return { id, ...d }
}

export async function remove(name, id) {
  await deleteDoc(ref(name, id))
  return id
}

export async function list(name, opts = {}) {
  let q = col(name)
  const constraints = []
  if (opts.where) {
    for (const w of opts.where) {
      constraints.push(where(...w))
    }
  }
  if (opts.orderBy) {
    constraints.push(orderBy(opts.orderBy.field, opts.orderBy.dir || 'asc'))
  }
  if (opts.limit) {
    constraints.push(limit(opts.limit))
  }
  if (constraints.length > 0) q = query(q, ...constraints)
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function listAll(name) {
  return list(name)
}

// -- Product-specific helpers --

export async function getProductBySlug(slug) {
  const items = await list(COLLECTIONS.PRODUCTS, { where: [['slug', '==', slug]], limit: 1 })
  return items[0] || null
}

export async function getProductsByCategory(categoryId) {
  return list(COLLECTIONS.PRODUCTS, { where: [['categoryId', '==', categoryId]] })
}

export async function getLowStockProducts(threshold) {
  const all = await listAll(COLLECTIONS.PRODUCTS)
  return all.filter((p) => p.stockQuantity <= (p.minimumStock || threshold || 20))
}

export async function getFeaturedProducts() {
  return list(COLLECTIONS.PRODUCTS, { where: [['featured', '==', true]] })
}

// -- Order-specific helpers --

export async function getOrdersByCustomer(customerId) {
  return list(COLLECTIONS.ORDERS, {
    where: [['customerId', '==', customerId]],
    orderBy: { field: 'createdAt', dir: 'desc' },
  })
}

export async function getOrdersByStatus(status) {
  return list(COLLECTIONS.ORDERS, {
    where: [['orderStatus', '==', status]],
    orderBy: { field: 'createdAt', dir: 'desc' },
  })
}

export async function getRecentOrders(n = 20) {
  return list(COLLECTIONS.ORDERS, {
    orderBy: { field: 'createdAt', dir: 'desc' },
    limit: n,
  })
}

// -- Audit log --

export async function logAudit(action, userId, details = {}) {
  try {
    await create(COLLECTIONS.AUDIT_LOGS, {
      action,
      userId,
      details,
      timestamp: Timestamp.now(),
    })
  } catch (e) {
    console.error('Audit log failed:', e)
  }
}

// -- Settings --

export async function getSetting(key) {
  const snap = await getDoc(ref(COLLECTIONS.SETTINGS, key))
  return snap.exists() ? snap.data().value : null
}

export async function setSetting(key, value) {
  await setDoc(ref(COLLECTIONS.SETTINGS, key), { value, updatedAt: Timestamp.now() })
}
