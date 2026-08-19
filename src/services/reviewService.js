import { COLLECTIONS, create, read, update, remove, list } from '../lib/db'

/*
  REVIEW SCHEMA — reviews/{reviewId}
  {
    productId: "product123",
    productName: "Live Broiler Chicken",
    customerId: "cust123",
    customerName: "Chioma O.",
    customerEmail: "chioma@email.com",
    rating: 5,
    comment: "Excellent quality chicken!",
    images: [],
    date: "2026-07-21",
    status: "pending",    // pending | approved | hidden | rejected
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
*/

export async function createReview(data) {
  return create(COLLECTIONS.REVIEWS, data)
}

export async function getReview(id) {
  return read(COLLECTIONS.REVIEWS, id)
}

export async function updateReview(id, data) {
  return update(COLLECTIONS.REVIEWS, id, data)
}

export async function deleteReview(id) {
  return remove(COLLECTIONS.REVIEWS, id)
}

export async function getAllReviews() {
  return list(COLLECTIONS.REVIEWS, { orderBy: { field: 'createdAt', dir: 'desc' } })
}

export async function getReviewsByProduct(productId) {
  return list(COLLECTIONS.REVIEWS, { where: [['productId', '==', productId], ['status', '==', 'approved']] })
}

export async function getPendingReviews() {
  return list(COLLECTIONS.REVIEWS, { where: [['status', '==', 'pending']] })
}

export async function getProductRating(productId) {
  const reviews = await getReviewsByProduct(productId)
  if (reviews.length === 0) return { average: 0, count: 0 }
  const total = reviews.reduce((s, r) => s + r.rating, 0)
  return { average: (total / reviews.length).toFixed(1), count: reviews.length }
}
