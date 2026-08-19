/*
  SYNC SERVICE — Bridges Zustand local stores with Firestore.

  Usage:
    import { syncToFirestore, syncFromFirestore } from './services/syncService'
    await syncToFirestore('products', products)
    const products = await syncFromFirestore('products')

  This is a lightweight sync layer. In production, use Firestore's
  onSnapshot for real-time sync. The local Zustand stores serve as
  offline-first cache with Firestore as the source of truth.
*/

import { collection as col, getDocs, doc, writeBatch } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { COLLECTIONS } from '../lib/db'

/**
 * Push local collection to Firestore (upsert).
 * Each local item must have an `id` field.
 */
export async function syncToFirestore(collectionName, items) {
  const batch = writeBatch(db)
  for (const item of items) {
    const ref = doc(db, collectionName, item.id)
    const { id: _id, ...data } = item
    batch.set(ref, { ...data, syncedAt: new Date().toISOString() }, { merge: true })
  }
  await batch.commit()
}

/**
 * Pull all documents from a Firestore collection.
 */
export async function syncFromFirestore(collectionName) {
  const snap = await getDocs(col(db, collectionName))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

/**
 * Delete all documents in a Firestore collection (for seed reset).
 */
export async function clearCollection(collectionName) {
  const snap = await getDocs(col(db, collectionName))
  if (snap.empty) return
  const batch = writeBatch(db)
  snap.docs.forEach((d) => batch.delete(d.ref))
  await batch.commit()
}

export const SYNC_COLLECTIONS = Object.values(COLLECTIONS)
